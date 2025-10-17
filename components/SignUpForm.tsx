"use client"

import {useForm} from "react-hook-form";
import { useSignUp } from "@clerk/nextjs";
import {z} from "zod";

import { signUpSchema } from "@/schemas/signUpSchema";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";


export default function SignUpForm() {  
    const router = useRouter();
    const [verifying, setVerifying] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);
    const [verficationError, setVerificationError] = useState<string | null>(null);
    const [otp, setOtp] = useState('');
    const { signUp, setActive, isLoaded } = useSignUp();

    
    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: '',
            password: '',
            passwordConfirmation: ''
        }
    });

    const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
        if(!isLoaded) return;

        setIsSubmitting(true);
        setAuthError(null);

        try{
            await signUp.create({
                emailAddress: data.email,
                password: data.password
            });

            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

            setVerifying(true);
             
        } catch (error: any) {
            setAuthError(error.errors?.[0]?.message || 'An error occurred during sign up Please try again.');
            setIsSubmitting(false);
        } finally {
            setIsSubmitting(false);
        }

    }

    const handleVerificationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!isLoaded || !signUp) return;
        setIsSubmitting(true);
        setAuthError(null); 

        try {

            const result = await signUp.attemptEmailAddressVerification({ code: otp });
            if(result.status === 'complete' && result.createdSessionId) {
                await setActive({ session: result.createdSessionId });
                router.push('/');
            }
        } catch (error:any) {
            setVerificationError(error.errors?.[0]?.message || 'An error occurred during verification. Please try again.');
        } finally {
            setIsSubmitting(false);     
        }
    }

    if(verifying) {
        return (
            <div>Verification Form Email OTP</div>
        )
    }

    return (
        <div>Sign Up Form</div>
    )
}
