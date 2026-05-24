import { matchPath, useLocation } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export function useStoreView() {
    const location = useLocation();
    const user = useAuthStore((state) => state.user);

    const storeMatch = matchPath({ path: "/store/:userId", end: true }, location.pathname);
    const storeUserId = storeMatch?.params.userId;

    const isStorePage = Boolean(storeUserId);
    const isOwnStore = Boolean(storeUserId && user?.id && user.id === storeUserId);
    const isCustomerStoreView = isStorePage && !isOwnStore;

    return { storeUserId, isStorePage, isOwnStore, isCustomerStoreView };
}
