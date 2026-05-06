// Import Dependencies
import { useEffect, useReducer, ReactNode } from "react";

// Local Imports
import axios from "@/utils/axios";
import { isTokenValid, setSession } from "@/utils/jwt";
import { AuthProvider as AuthContext, AuthContextType } from "./context";
import { CheckOTPParams, User } from "@/@types/user";
//import { useCookies } from "react-cookie";

const API_URL = import.meta.env.VITE_API_BASE_URL;
// ----------------------------------------------------------------------

interface AuthAction {
  type:
    | "INITIALIZE"
    | "LOGIN_REQUEST"
    | "LOGIN_SUCCESS"
    | "LOGIN_ERROR"
    | "LOGOUT"
    | "UPDATE_PROFILE";
  payload?: Partial<AuthContextType>;
}

// Initial state
const initialState: AuthContextType = {
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  errorMessage: null,
  user: null,
  login: async () => {},
  logout: async () => {},
  checkOTP: async () => {},
  updateProfile: async (_updates: Partial<User>): Promise<User> => {
    return {} as User;
  },
};

// Reducer handlers
const reducerHandlers: Record<
  AuthAction["type"],
  (state: AuthContextType, action: AuthAction) => AuthContextType
> = {
  INITIALIZE: (state, action) => ({
    ...state,
    isAuthenticated: action.payload?.isAuthenticated ?? false,
    isInitialized: true,
    user: action.payload?.user ?? null,
  }),

  LOGIN_REQUEST: (state) => ({
    ...state,
    isLoading: true,
  }),

  LOGIN_SUCCESS: (state, action) => ({
    ...state,
    isAuthenticated: true,
    isLoading: false,
    user: action.payload?.user ?? null,
  }),

  LOGIN_ERROR: (state, action) => ({
    ...state,
    errorMessage: action.payload?.errorMessage ?? "An error occurred",
    isLoading: false,
  }),

  LOGOUT: (state) => ({
    ...state,
    isAuthenticated: false,
    user: null,
  }),

  UPDATE_PROFILE: (state, action) => ({
    ...state,
    user: action.payload?.user ?? null, // merge updated fields
  }),
};

// Reducer function
const reducer = (
  state: AuthContextType,
  action: AuthAction,
): AuthContextType => {
  const handler = reducerHandlers[action.type];
  return handler ? handler(state, action) : state;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const init = async () => {
      try {
        const authToken = window.localStorage.getItem("authToken");

        if (authToken && isTokenValid(authToken)) {
          setSession(authToken);

          //const response = await axios.get<{ user: User }>("/user/profile");
          const response = await axios.post(
            `${API_URL}/user/profile`,
            {},
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authToken}`,
              },
              withCredentials: true, // if backend uses cookies
            },
          );
          const user = response.data;

          dispatch({
            type: "INITIALIZE",
            payload: {
              isAuthenticated: true,
              user,
            },
          });
        } else {
          dispatch({
            type: "INITIALIZE",
            payload: {
              isAuthenticated: false,
              user: null,
            },
          });
        }
      } catch (err) {
        console.error(err);
        dispatch({
          type: "INITIALIZE",
          payload: {
            isAuthenticated: false,
            user: null,
          },
        });
      }
    };

    init();
  }, []);

  const login = async (credentials: { username: string; password: string }) => {
    dispatch({ type: "LOGIN_REQUEST" });

    try {
      const response = await axios.post<{
        authToken: string;
        user: User;
        token_type: string;
        expires_in: number;
      }>(`${API_URL}/auth/login`, credentials);

      //const { authToken, user, token_type, expires_in } = response.data;
      const { authToken, user } = response.data;
      console.log("login response : ", response.data);

      if (
        typeof authToken !== "string" ||
        typeof user !== "object" ||
        user === null
      ) {
        throw new Error("Response is not valid");
      }

      const queryParams = new URLSearchParams(window.location.search);
      const redirect = queryParams.get("redirect");

      // Handle 2FA
      if (user?.enable_google2fa && user?.google2fa_secret) {
        localStorage.setItem("pending2FAUser", JSON.stringify(user));
        localStorage.setItem("pendingUserToken", authToken);

        const verificationURL = redirect
          ? `/verification?redirect=${encodeURIComponent(redirect)}`
          : "/verification";

        window.location.href = verificationURL;
        return;
      } else if (
        (!user?.google2fa_secret || user?.google2fa_secret == "") &&
        user?.enable_google2fa
      ) {
        const userData = JSON.stringify(user);
        localStorage.setItem("pending2FAUser", userData);
        localStorage.setItem("pendingUserToken", authToken);

        const qrURL = redirect
          ? `/qr?redirect=${encodeURIComponent(redirect)}`
          : "/qr";

        window.location.href = qrURL;
        return;
      } else {
        // Normal login success
        localStorage.setItem("user_id", user.id);
        localStorage.setItem("authToken", authToken);
        setSession(authToken);

        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { user },
        });
      }
    } catch (err: any) {
      console.log("err: ", err);
      dispatch({
        type: "LOGIN_ERROR",
        payload: {
          errorMessage: err.message ? err.message : "Login failed",
        },
      });
    }
  };

  const checkOTP = async (params: CheckOTPParams) => {
    dispatch({ type: "LOGIN_REQUEST" });

    try {
      const token = localStorage.getItem("pendingUserToken");
      console.log('token: ', token);
      if (!token) {
        throw new Error("Missing pending user token");
      }

      // detect if user is in setup or login flow
      const secret = localStorage.getItem("pending2FASecret");
      const url = secret ? "/2fa/enable" : "/2fa/verify-login";

      const body = secret
        ? { token: params.one_time_password, secret: secret }
        : { token: params.one_time_password };

      const response = await axios.post(`${API_URL}${url}`, body, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      console.log('response 2fa: ', response);

      if (response.status > 201) {
        dispatch({
          type: "LOGIN_ERROR",
          payload: { errorMessage: "Invalid OTP" },
        });
        return;
      }

      // ✅ Success: finalize session
      setSession(token);
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;

      const user = params.user;
      localStorage.setItem("user_id", user.id);
      localStorage.setItem("authToken", token);

      dispatch({ type: "LOGIN_SUCCESS", payload: { user } });

      // Cleanup temporary storage
      localStorage.removeItem("pending2FAUser");
      localStorage.removeItem("pendingUserToken");
      localStorage.removeItem("pending2FASecret");
    } catch (err: any) {
      console.error(err);

      dispatch({
        type: "LOGIN_ERROR",
        payload: {
          errorMessage:
            err.response?.data?.message || "Google Authenticator failed",
        },
      });
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
  try {
    const token = localStorage.getItem("authToken");
    if (!token) throw new Error("Missing auth token");

    const response = await axios.post(
      `${API_URL}/user/update_profile`,
      updates,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      },
    );

    const updatedUser = response.data;

    // Update context state
    dispatch({
      type: "UPDATE_PROFILE",
      payload: { user: updatedUser as User },
    });

    return updatedUser;
  } catch (err: any) {
    console.error("Profile update failed:", err);
    throw err;
  }
};


  const logout = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response: any = await axios.post(
        `${API_URL}/auth/logout`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true, // if backend uses cookies
        },
      );
      const { status } = response.data;
      if (status) {
        setSession(null);
        dispatch({ type: "LOGOUT" });
      }
    } catch (err: any) {
      console.log("logout error: ", err);
    }
  };

  if (!children) {
    return null;
  }

  return (
    <AuthContext
      value={{
        ...state,
        login,
        logout,
        checkOTP,
        updateProfile,
      }}
    >
      {children}
    </AuthContext>
  );
}
