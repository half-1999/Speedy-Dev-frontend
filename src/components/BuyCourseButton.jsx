import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { useCreateCheckoutSessionMutation } from "@/features/api/purchaseApi";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";

const BuyCourseButton = ({ courseId, refetchCourse }) => {
  const [
    createCheckoutSession,
    { data, isLoading, isSuccess, isError, error },
  ] = useCreateCheckoutSessionMutation();

  const [paymentNumber, setPaymentNumber] = useState(""); // State to store payment number
  const [isWaiting, setIsWaiting] = useState(false); // State to handle temporary loading
  const navigate = useNavigate();

  // Handle input change
  const handleInputChange = (value) => {
    setPaymentNumber(value);
  };

  const purchaseCourseHandler = async () => {
    if (paymentNumber.length !== 6) {
      toast.error("Please enter the 6 digits secret code.");
      return;
    }

    // Show the "Please wait" loader for 2 seconds
    setIsWaiting(true);
    setTimeout(async () => {
      setIsWaiting(false);

      // Proceed with the API call
      await createCheckoutSession({ courseId, paymentNumber });
    }, 2000);
  };

  useEffect(() => {
    if (isSuccess) {
      console.log(isSuccess);

      // Check if the response data is valid
      if (data?.message === "Payment successful, course enrolled!") {
        toast.success("Payment successful, course enrolled!");
        refetchCourse();
      } else {
        toast.error("Invalid response from server.");
      }
    }

    if (isError) {
      toast.error(error?.data?.message || "Failed to create checkout session");
    }
  }, [data, isSuccess, isError, error]);

  return (
    <div className="flex flex-col items-center space-y-1 w-full">
      <h1 className="">Enter the Secret Code</h1>
      <div>
        <InputOTP
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
          value={paymentNumber}
          onChange={handleInputChange}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
      <p className="text-xs">For Testing use 000000</p>

      {paymentNumber && (
        <Button
          disabled={isLoading || isWaiting}
          onClick={purchaseCourseHandler}
          className="w-full max-w-xs"
        >
          {isLoading || isWaiting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </>
          ) : (
            "Purchase Course"
          )}
        </Button>
      )}
    </div>
  );
};

export default BuyCourseButton;
