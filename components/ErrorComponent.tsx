"use client";

import React from "react";
import { AlertCircle } from "lucide-react";

const ErrorComponent = () => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-[300px] w-full p-8 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full animate-pulse transition-all duration-500 group-hover:bg-red-500/30" />
        <div className="relative bg-red-500/10 p-4 rounded-full ring-1 ring-red-500/20 shadow-sm transition-transform duration-300 group-hover:scale-105">
          <AlertCircle className="w-10 h-10 text-red-500" strokeWidth={1.5} />
        </div>
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
        Something went wrong
      </h3>

      <p className="text-sm text-muted-foreground max-w-[400px] mx-auto leading-relaxed">
        We encountered an unexpected error while trying to process your request.
        Please try again or contact support if the problem persists.
      </p>
    </div>
  );
};

export default ErrorComponent;
