import {CHANGE_AVATAR, CHANGE_NAME, CHANGE_STATS} from "../actions/userAction.js";

export const shmitterReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, user: {...state.user, avatar: action.payload || state.user.avatar}};
        case CHANGE_STATS: {
            const res = state.stats[action.payload.statsType] + action.payload.sum;
            return {...state, stats: {...state.stats, [action.payload.statsType]:  Math.max(0, res)}
            };
        }

        default:
            return state;
    }
};