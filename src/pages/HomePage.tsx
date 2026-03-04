import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CustomNavbar from "@/shared/components/CustomNavbar";
import FooterPage from "@/shared/components/FooterPage";
import { BadgeCheckIcon, LockIcon, RocketIcon, ZapIcon } from "lucide-react";

const HomePage = () => {
  return (
    <>
      <CustomNavbar />

      <main className="min-h-screen text-center">
        <section className="flex flex-col items-center justify-center p-16 gap-8">
          <div className="w-2xl space-y-4">
            <h1 className="text-5xl font-black tracking-wide">
              Welcome to Our Platform
            </h1>
            <p className="text-lg">
              Build amazing things with our powerful tools and services. Get
              started today and transform your ideas into reality.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button size={"lg"}>Get Started</Button>
            <Button size={"lg"} variant={"secondary"}>
              Learn More
            </Button>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center p-16 gap-8">
          <h2 className="text-2xl font-bold">Our Fetures</h2>

          <div className="grid grid-cols-3 w-full gap-8">
            <Card>
              <CardContent className="text-left space-y-4">
                <CardTitle className="flex flex-col text-left gap-2">
                  <RocketIcon className="stroke-primary" size={26} />
                  <span>Fast Performance</span>
                </CardTitle>

                <CardDescription className="text-base leading-tight">
                  Lightning-fast load times and optimized performance for the
                  best user experience.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-left space-y-4">
                <CardTitle className="flex flex-col text-left gap-2">
                  <LockIcon className="stroke-primary" size={26} />
                  <span>Secure and Safe</span>
                </CardTitle>

                <CardDescription className="text-base leading-tight">
                  Enterprise-level security to keep your data protected and
                  secure at all times.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-left space-y-4">
                <CardTitle className="flex flex-col text-left gap-2">
                  <ZapIcon className="stroke-primary" size={26} />
                  <span>Easy to Use</span>
                </CardTitle>

                <CardDescription className="text-base leading-tight">
                  Intuitive interface designed for users of all skill levels.
                  Get started in minutes.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="grid grid-cols-2 border p-16 gap-8">
          <div className="flex flex-col justify-center text-left space-y-4">
            <h2 className="text-2xl font-bold">About Company</h2>
            <p className="whitespace-pre-line">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
              esse repellat quod expedita nobis consequuntur optio deserunt
              possimus ab voluptatibus ullam iste voluptate, aliquid ipsa
              doloremque nulla dolore ipsam exercitationem tenetur veritatis,
              eligendi eum iure. Voluptatem unde dolor optio doloribus delectus
              labore doloremque quidem natus eos, adipisci aperiam, magnam et.
              {"\n"} {"\n"}
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima
              optio velit quae odio explicabo excepturi veniam. Eveniet,
              incidunt sapiente dolorum placeat in, magni quibusdam autem eaque
              consequatur maxime inventore dicta possimus voluptate a. Autem
              rerum velit dolore alias at natus et odio, quos doloremque aliquam
              vel soluta officia mollitia atque!
            </p>
          </div>
          <AspectRatio ratio={16 / 9} className="max-w-800 h-fit border">
            <img src="https://picsum.photos/id/100/700/400" alt="" />
          </AspectRatio>
        </section>

        <section className="flex flex-col items-center justify-center p-16 gap-8">
          <h2 className="text-2xl font-bold">Simple Pricing</h2>

          <div className="grid grid-cols-3 w-full gap-8">
            <Card className="text-left">
              <CardHeader>
                <CardTitle className="text-lg">Starter</CardTitle>

                <CardDescription className="text-lg font-normal">
                  <span className="text-2xl font-semibold tracking-tight">
                    Rp150.000
                  </span>
                  /mo
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-col">
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> 5 projects
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> 10GB storages
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> Basic Support
                  </li>
                </ul>
              </CardContent>

              <CardFooter>
                <Button size={"lg"} variant={"outline"} className="w-full">
                  Choose plan
                </Button>
              </CardFooter>
            </Card>

            <Card className="text-left">
              <CardHeader>
                <CardTitle className="text-lg">Professional</CardTitle>

                <CardDescription className="text-lg font-normal">
                  <span className="text-2xl font-semibold tracking-tight">
                    Rp455.000
                  </span>
                  /mo
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-col">
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> Unlimited projects
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> 100GB storages
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> Priority Support
                  </li>
                </ul>
              </CardContent>

              <CardFooter>
                <Button size={"lg"} className="w-full">
                  Choose plan
                </Button>
              </CardFooter>
            </Card>

            <Card className="text-left">
              <CardHeader>
                <CardTitle className="text-lg">Enterprise</CardTitle>

                <CardDescription className="text-lg font-normal">
                  <span className="text-2xl font-semibold tracking-tight">
                    Rp955.000
                  </span>
                  /mo
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-col">
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> Unlimited Everything
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> 1TB storage
                  </li>
                  <li className="inline-flex gap-2 items-center">
                    <BadgeCheckIcon size={20} /> 24/7 Support
                  </li>
                </ul>
              </CardContent>

              <CardFooter>
                <Button size={"lg"} variant={"outline"} className="w-full">
                  Choose plan
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center p-16 gap-8">
          <div className="w-2xl space-y-4">
            <h2 className="text-2xl font-bold">Get in Touch</h2>

            <p>
              Have questions? We'd love to hear from you. Send us a message and
              we'll respond as soon as
            </p>
          </div>

          <Button size={"lg"}>Contact Us</Button>
        </section>
      </main>

      <FooterPage />
    </>
  );
};

export default HomePage;
