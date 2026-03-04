import type { User } from "@/App";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import CustomNavbar from "@/shared/components/CustomNavbar";
import FooterPage from "@/shared/components/FooterPage";
import {
  EyeIcon,
  EyeOffIcon,
  HouseIcon,
  KeyRoundIcon,
  MailIcon,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

interface LoginProps {
  onLogin: (user: User) => void;
}

const LoginPage = ({ onLogin }: LoginProps) => {
  const [isViewPassword, setIsViewPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onLogin({ email, password });
    navigate("/admin/dashboard");
  };

  return (
    <>
      <CustomNavbar />

      <main className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-md sm:max-w-xl flex flex-col gap-6 mx-auto">
          <div className="flex items-center justify-between ">
            <div>
              <Link to={"/"} className="flex gap-1 text-primary">
                <HouseIcon />
                Back
              </Link>
            </div>
          </div>
          <Card className="p-6 sm:p-8 lg:p-12">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Login</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Login to access dashboard
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit}>
                <FieldSet>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <InputGroup className="py-4">
                        <InputGroupInput
                          id="email"
                          type="email"
                          placeholder="m@example.com"
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />

                        <InputGroupAddon>
                          <MailIcon />
                        </InputGroupAddon>
                      </InputGroup>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <div className="relative">
                        <InputGroup className="py-4">
                          <InputGroupInput
                            id="password"
                            type={isViewPassword ? "text" : "password"}
                            required
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          {isViewPassword ? (
                            <EyeIcon
                              size={"1.2rem"}
                              className="absolute right-4 top-2 z-10 cursor-pointer text-foreground"
                              onClick={() => {
                                setIsViewPassword(!isViewPassword);
                              }}
                            />
                          ) : (
                            <EyeOffIcon
                              size={"1.2rem"}
                              className="absolute right-4 top-2 z-10 cursor-pointer text-foreground"
                              onClick={() => setIsViewPassword(!isViewPassword)}
                            />
                          )}

                          <InputGroupAddon>
                            <KeyRoundIcon />
                          </InputGroupAddon>
                        </InputGroup>
                      </div>
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <Field>
                      <Button type="submit">Login</Button>
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <FooterPage />
    </>
  );
};

export default LoginPage;
