import React, { createContext, useContext, useState, ReactNode } from "react";

interface ImageContextType {
  base64: string | null;
  setBase64: (base64: string | null) => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const ImageProvider = ({ children }: { children: ReactNode }) => {
  const [base64, setBase64] = useState<string | null>(null);

  return (
    <ImageContext.Provider value={{ base64, setBase64 }}>
      {children}
    </ImageContext.Provider>
  );
};

export const useImage = () => {
  const context = useContext(ImageContext);
  if (context === undefined) {
    throw new Error("useImage must be used within an ImageProvider");
  }
  return context;
};
