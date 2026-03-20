# Snippet: Dependency Injection in React

이 프로젝트(`snippet-dependency-injection`)는 React 환경에서 **의존성 주입(Dependency Injection, DI)** 패턴을 어떻게 적용할 수 있는지 보여주는 예제(Snippet) 저장소입니다.
상태 관리 도구인 **Zustand**를 함께 사용하여 효율적이고 결합도가 낮은 아키텍처를 설계했습니다.

## 🏗️ 기술 스택
- **프레임워크**: React (v19) + Vite
- **상태 관리**: Zustand (v5)

## 📂 폴더 구조 및 계층 (Layered Architecture)

프로젝트는 명확한 책임 분리를 위해 아래와 같은 계층 구조를 가집니다:

* **`api/`** (네트워크 통신 계층): 외부 API 서버와의 HTTP 통신을 담당합니다. (`userApi.js`, `todoApi.js`, `mockTodoApi.js`)
* **`repositories/`** (데이터 접근 계층): 데이터 소스를 가져오는 역할을 추상화합니다.
* **`services/`** (비즈니스 로직 계층): 순수한 비즈니스 로직 및 데이터 포맷팅 처리를 담당합니다.
* **`stores/`** (상태 관리 계층): UI 상태를 관리합니다 (Zustand). 팩토리 함수를 통해 의존성을 주입받습니다.
* **`components/`** (UI 계층): React 컴포넌트로, 런타임에 Repository → Service → Store 모듈들을 조립(Wiring)하여 사용합니다.

## 💡 의존성 주입(DI) 핵심 내용

Zustand 스토어를 직접 싱글톤으로 생성하지 않고 팩토리(생성기) 함수 기반으로 의존성을 주입받게 함으로써 아래와 같은 이점을 얻습니다.

1. **테스트 및 모킹 용이성**: `todoApi` 대신 `mockTodoApi`를 주입하기만 하면 전체 코드 수정 없이 로컬 단위 테스트나 개발 환경으로 즉시 전환이 가능합니다.
2. **결합도 감소**: `UserStore`는 `UserService`의 구체적인 구현(Fetch, DB 조회 등)에 대해 몰라도 인터페이스 메서드만 호출하면 됩니다.
3. **유지 보수성 향상**: 각 계층(컴포넌트, 전역 상태, 통신 로직)이 완벽하게 분리되어 에러 추적과 코드 확장이 매우 쉬워집니다.

> 📝 **더 자세한 분석 문서**
> 세부적인 구현 로직과 전체 아키텍처 연결 과정에 대한 상세 분석은 `doc/architecture_analysis.md` 파일을 참고해 주세요.

---

### 시작하기

이 프로젝트를 로컬 환경에서 실행하려면 아래 명령어를 사용하세요.

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```
