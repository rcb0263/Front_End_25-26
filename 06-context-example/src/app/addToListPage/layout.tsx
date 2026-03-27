import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./style.css";
import { ListaProvider } from "@/context/listaContext";

const LayoutAddToList = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <body>
        <div className="rosayPuñetazoEnElOjo">
            {children}
        </div>
    </body>
  )
}

export default LayoutAddToList