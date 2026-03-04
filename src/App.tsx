import {
  useLayoutEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

export type User = {
  email: string;
  password: string;
};

export type AppLayoutProps = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
};

export type RoutesProps = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
};

const Wrapper = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return children;
};

const App = () => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <Wrapper>
      <AppRoutes user={user} setUser={setUser} />
    </Wrapper>
  );
};

export default App;
