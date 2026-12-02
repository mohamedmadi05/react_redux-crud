const initialState = {
    students: []
};

// Actions
export const ADD_STUDENT = "ADD_STUDENT";
export const DELETE_STUDENT = "DELETE_STUDENT";
export const UPDATE_STUDENT = "UPDATE_STUDENT";

// Reducer
function studentReducer(state = initialState, action) {

    switch (action.type) {

        case ADD_STUDENT:
            return {
                ...state,
                students: [...state.students, action.payload]
            };

        case DELETE_STUDENT:
            return {
                ...state,
                students: state.students.filter(
                    e => e.id !== action.payload
                )
            };

        case UPDATE_STUDENT:
            return {
                ...state,
                students: state.students.map(e =>
                    e.id === action.payload.id
                        ? action.payload
                        : e
                )
            };

        default:
            return state;
    }
}

export default studentReducer;