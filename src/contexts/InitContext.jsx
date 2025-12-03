import React, { createContext, useContext, useEffect, useState } from "react";
import { Spin } from "antd";

const InitContext = createContext();

export function InitProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "#fafafa",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Spin size="large" />
          <p style={{ marginTop: 16, color: "#666" }}>
            Carregando aplicação...
          </p>
        </div>
      </div>
    );
  }

  return (
    <InitContext.Provider value={{ isReady, error }}>
      {children}
    </InitContext.Provider>
  );
}

export function useInit() {
  const context = useContext(InitContext);
  if (!context) {
    throw new Error("useInit deve ser usado dentro de InitProvider");
  }
  return context;
}
