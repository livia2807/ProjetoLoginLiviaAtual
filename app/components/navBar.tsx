'use cliente';

import Cookies from "js-cookie"; // Importamos a biblioteca
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";


export default function Navbar() {

  const router = useRouter();
  const [nome, setNome] = useState("");
  useEffect(() => {
    const userName = Cookies.get("userName");

    if (userName) {
      setNome(userName);
    } else {
      router.push("/");
    }
  }, [router]);

  function logout(){
    Cookies.remove("logged");
    Cookies.remove("userName");
    router.push("/");
  }
  return (
    <nav style={{
      display: 'flex',
      gap: '20px',
      padding: '20px',
      backgroundColor: '#111',
      color: 'white',
      fontFamily: 'cursive',
      boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.25)',

    }}>
      <h1 style={{
        marginTop: 10,
        color: "white",
      }}>Seja Bem-vindo {nome}</h1>

      <div>
        <a href="/dashboard" style={{
          marginLeft: 990,
          marginTop: 20,
        }}>Dashboard</a>

        <a href="/dashboard/produtos" style={{
          marginTop: 20,
          marginLeft: 20
        }}>Produtos</a>

        <button
            onClick={logout}
            style={{
              backgroundColor: 'orange',
              color: 'white',
              padding: '10px',
              borderRadius: '8px',
              marginLeft:10             
            }}
          >
            Sair do Sistema
          </button>

      </div>
    </nav>
  );

}
