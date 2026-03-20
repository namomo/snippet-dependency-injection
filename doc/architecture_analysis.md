# 🧩 프로젝트 아키텍처 및 의존성 주입(DI) 심층 분석 문서

## 1. 개요 및 설계 철학

본 프로젝트(`snippet-dependency-injection`)는 React 웹 애플리케이션 환경에서 코리아 아키텍처(클린 아키텍처)의 핵심 개념과 **의존성 주입(Dependency Injection, DI)** 패턴을 어떻게 실무적으로 적용할 수 있는지 명확하게 보여주는 예제입니다.

React 생태계에서 전역 상태를 관리하기 위해 주로 차용되는 **Zustand**를 함께 활용하였으며, 일반적으로 Zustand 스토어를 싱글톤(Singleton)으로 생성해 직접 가져다 쓰는 방식이 아니라, 팩토리 패턴(Factory Pattern)을 활용해 **외부에서 의존성을 주입**받는 형태로 구현된 것이 가장 큰 특징입니다. 이를 통해 각 모듈 간의 결합도(Coupling)를 낮추고, 응집도(Cohesion)를 높이며, 테스트 용이성(Testability)을 극대화했습니다.

---

## 2. 계층별 상세 분석 (Layered Architecture)

프로젝트는 명확한 책임의 분리를 위해 여러 디렉터리로 나뉘어 있습니다. 각각의 계층은 자신보다 하위에 있는 계층에만 의존해야 한다는 원칙을 따릅니다. (컴포넌트 ➔ 상태 관리 ➔ 비즈니스 로직 ➔ 데이터 추상화 ➔ 외부 API)

### 2.1 API 통신 계층 (`src/api`)
외부 서버와의 통신 책임을 담당합니다. 순수하게 HTTP 요청(fetch 등)을 처리하고 응답을 반환합니다.
- `userApi.js` / `todoApi.js`: 실제 프로덕션에서 동작할 Fetch 요청 로직이 들어있습니다.
- `mockTodoApi.js`: 프론트엔드 개발 시 백엔드가 준비되지 않았거나, 단위 테스트를 수행할 때 실제 네트워크 호출 대신 가짜(Mock) 데이터를 반환하도록 만든 객체입니다. 객체의 인터페이스(메서드명, 반환 타입 등)는 `todoApi.js`와 동일하게 유지됩니다.

### 2.2 데이터 추상화 계층 (`src/repositories`)
데이터 소스가 API, 로컬 스토리지, 혹은 별도의 데이터베이스 중 어느 곳에서 오는지 비즈니스 로직이 알 필요 없도록 추상화하는 계층입니다.
```javascript
// src/repositories/userRepository.js
import { getUserApi } from '../api/userApi';

export const createUserRepository = () => ({
  getUser: async () => {
    // 내부적으로 API를 호출하지만, 외부 서비스 계층은 이 구현을 모름
    return await getUserApi();
  },
});
```

### 2.3 비즈니스 로직 계층 (`src/services`)
순수한 비즈니스 로직을 담당합니다. Repository로부터 받은 날것의 데이터를 UI에서 보여주기 좋게 포맷팅하거나 알고리즘 로직을 수행합니다. 여기서부터 본격적으로 **의존성 주입**이 시작됩니다.
```javascript
// src/services/userService.js
// 의존성(repository)을 외부에서 주입받음
export const createUserService = (repository) => ({
  getFormattedUser: async () => {
    const user = await repository.getUser();
    return {
      ...user,
      fullName: `${user.firstName} ${user.lastName}`, // 데이터 가공
    };
  },
});
```

### 2.4 상태 관리 계층 (`src/stores`)
UI 컴포넌트의 전역 상태를 관리하기 위해 Zustand를 도입한 계층입니다.
일반적으로 Zustand는 `export const useStore = create((set) => ({...}))` 형태로 선언되지만, 본 프로젝트는 함수 트리를 한 번 감싼 **팩토리 생성 방식**을 택했습니다.
```javascript
// src/stores/userStore.js
import create from 'zustand';

// 의존성(userService)을 외부에서 주입받아 스토어를 생성
export const createUserStore = (userService) =>
  create((set) => ({
    user: null,
    loading: false,
    fetchUser: async () => {
      set({ loading: true });
      try {
        const user = await userService.getFormattedUser();
        set({ user, loading: false });
      } catch (e) {
        set({ loading: false });
      }
    },
  }));
```

### 2.5 UI / 컴포넌트 계층 (`src/components`)
가장 최상위 레벨인 React 컴포넌트 환경입니다. 이곳은 지금까지 파편화되어 있던 `API`, `Repository`, `Service`, `Store` 계층을 **하나의 인스턴스로 조립**(Wiring)하는 역할을 추가로 맡습니다.

#### **🌟 의존성 주입 조립부 예시 (`UserProfile.jsx`)**
```javascript
// 런타임 시점에 필요한 모듈을 주입하여 스토어 객체 생성
const userStore = createUserStore(
  createUserService(
    createUserRepository()
  )
);

export const UserProfile = () => {
  const { user, loading, fetchUser } = userStore();
  // ... 컴포넌트 로직
};
```

---

## 3. 이 아키텍처가 제공하는 실무적 이점

1. **완벽한 교체 가능성 (Pluggability)**
   아래 `TodoList.jsx` 코드를 보면 프로덕션용 코드(`todoApi`)를 테스트/개발용 코드(`mockTodoApi`)로 언제든지 교체할 수 있습니다. 
   ```javascript
   // import { mockTodoApi } from '../api/mockTodoApi';
   const todoStore = createTodoStore(todoApi);
   // const todoStore = createTodoStore(mockTodoApi); // 주석만 해제하면 즉시 로컬 데이터로 전환 완료
   ```

2. **단위 테스트 가시성 향상 (Highly Testable)**
   예를 들어, `UserService`를 단위 테스트할 때 복잡하게 HTTP 모듈을 모킹할 필요가 없습니다. 그저 가짜(Repository)를 주입해주기만 하면 됩니다.
   ```javascript
   // 테스트 예시
   const fakeRepo = { getUser: async () => ({ firstName: 'John', lastName: 'Doe' }) };
   const service = createUserService(fakeRepo);
   // 서비스 로직 로컬 단위 테스트
   expect(await service.getFormattedUser()).toEqual({ firstName: 'John', lastName: 'Doe', fullName: 'John Doe' });
   ```

3. **관심사의 완벽한 분리 (Separation of Concerns)**
   상태(Store)는 더 이상 스스로 데이터를 어디서 가져오는지, 어떻게 가공하는지 알지 못합니다. 그저 주입받은 서비스(Service)의 메서드를 호출할 뿐입니다. 에러가 발생하면 어느 계층의 문제인지 빠르고 정확하게 파악할 수 있습니다.

## 4. 결론

본 프로젝트의 DI 아키텍처는 React 어플리케이션이 어느 정도 복잡도를 갖췄을 때 반드시 맞닥뜨리는 "컴포넌트 내에 난무하는 비즈니스/통신 로직 문제"를 세련되게 해결합니다. 초기 세팅 시 팩토리 패턴을 작성하는 공수가 조금 더 들지만, 이를 상쇄하고도 남는 유지 보수성과 클린 코드 관점에서의 확장성을 제공합니다.
