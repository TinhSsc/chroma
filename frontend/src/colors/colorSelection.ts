export const initialColorSelection = { id: '', applying: false };

type ColorSelection = typeof initialColorSelection;
type ColorSelectionAction = { type: 'select' | 'drop'; id: string } | { type: 'dismiss' | 'reset' };

export function colorSelection(
  state: ColorSelection,
  action: ColorSelectionAction,
): ColorSelection {
  switch (action.type) {
    case 'select':
      return { id: action.id, applying: state.id !== action.id || !state.applying };
    case 'drop':
      return { id: action.id, applying: state.applying };
    case 'dismiss':
      return { ...state, applying: false };
    case 'reset':
      return initialColorSelection;
  }
}
