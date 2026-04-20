export type Screen = 'login' | 'topics' | 'topic-details' | 'discussion' | 'summary';

export interface AppState {
  screen: Screen;
  isLoggedIn: boolean;
  selectedTopicId?: string;
  currentQuestion?: number;
}

export interface NavigationAction {
  type: 'LOGIN' | 'LOGOUT' | 'SELECT_TOPIC' | 'START_DISCUSSION' | 'NEXT_QUESTION' | 'END_SESSION' | 'BACK';
  payload?: any;
}

export function navigationReducer(state: AppState, action: NavigationAction): AppState {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, screen: 'topics', isLoggedIn: true };

    case 'SELECT_TOPIC':
      return {
        ...state,
        screen: 'topic-details',
        selectedTopicId: action.payload,
        currentQuestion: undefined,
      };

    case 'START_DISCUSSION':
      return {
        ...state,
        screen: 'discussion',
        currentQuestion: 1,
      };

    case 'NEXT_QUESTION':
      const nextQ = (state.currentQuestion || 1) + 1;
      if (nextQ > 7) {
        // End of questions, go to summary
        return { ...state, screen: 'summary' };
      }
      return { ...state, currentQuestion: nextQ };

    case 'END_SESSION':
      return {
        ...state,
        screen: 'topics',
        selectedTopicId: undefined,
        currentQuestion: undefined,
      };

    case 'BACK':
      if (state.screen === 'topic-details') {
        return { ...state, screen: 'topics' };
      }
      if (state.screen === 'discussion') {
        return { ...state, screen: 'topic-details' };
      }
      return state;

    case 'LOGOUT':
      return {
        screen: 'login',
        isLoggedIn: false,
        selectedTopicId: undefined,
        currentQuestion: undefined,
      };

    default:
      return state;
  }
}
