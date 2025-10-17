import Image from "next/image";
import {Card, CardBody, CardHeader} from "@heroui/card";
import {Divider} from "@heroui/divider";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-default-50">
      <div className="flex justify-center items-center min-h-screen">
      <Card  className="w-full max-w-md border border-default-200 bg-default-50 shadow-xl rounded-lg"> 
        <CardHeader className="flex  flex-col items-center justify-center gap-2 p-4">
          <h1 className="text-2xl font-bold">Create Your Account</h1>
          <p className="text-md">Sign up to start managing your images securely</p>
        </CardHeader>
        <Divider />
        <CardBody className="flex flex-col px-4 py-2">

         
        </CardBody>
      </Card>
      </div>
    </div>
   
  );
}
