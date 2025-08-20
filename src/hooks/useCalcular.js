import { useState } from "react";
import Swal from "sweetalert2";

const useCalcular = () => {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [numero3, setNumero3] = useState("");
  const [numero4, setNumero4] = useState("");
  const [numero5, setNumero5] = useState("");

  const [subtotal, setSubtotal] = useState("");
  const [descuento, setDescuento] = useState(""); 
  const [total, setTotal] = useState("");

  const hacerCalculo = () => {

    if (numero1 === "") return Swal.fire("Falta dato", "Ingrese el primer número", "warning");
    if (numero2 === "") return Swal.fire("Falta dato", "Ingrese el segundo número", "warning");
    if (numero3 === "") return Swal.fire("Falta dato", "Ingrese el tercer número", "warning");
    if (numero4 === "") return Swal.fire("Falta dato", "Ingrese el cuarto número", "warning");
    if (numero5 === "") return Swal.fire("Falta dato", "Ingrese el quinto número", "warning");

    const n1 = Number(numero1);
    const n2 = Number(numero2);
    const n3 = Number(numero3);
    const n4 = Number(numero4);
    const n5 = Number(numero5);

    if ([n1, n2, n3, n4, n5].some(isNaN)) {
      return Swal.fire("Valores inválidos", "Todos los campos deben ser numéricos.", "error");
    }

    const subtotalNumber = n1 + n2 + n3 + n4 + n5;
    setSubtotal(subtotalNumber.toFixed(2));

    let etiqueta = "0%";
    let montoDescuento = 0;

    if (subtotalNumber < 1000) {
      etiqueta = "0%";
      montoDescuento = 0;
    } else if (subtotalNumber < 5000) {
      etiqueta = "10%";
      montoDescuento = subtotalNumber * 0.10;
    } else if (subtotalNumber < 9000) {
      etiqueta = "20%";
      montoDescuento = subtotalNumber * 0.20;
    } else if (subtotalNumber < 13000) {
      etiqueta = "30%";
      montoDescuento = subtotalNumber * 0.30;
    } else {
      etiqueta = "40%";
      montoDescuento = subtotalNumber * 0.40;
    }

    const totalNumber = subtotalNumber - montoDescuento;

    setDescuento(etiqueta);
    setTotal(totalNumber.toFixed(2));
  };

  const limpiar = () => {
    setNumero1("");
    setNumero2("");
    setNumero3("");
    setNumero4("");
    setNumero5("");
    setSubtotal("");
    setDescuento("");
    setTotal("");
  };

  return {
    numero1, setNumero1,
    numero2, setNumero2,
    numero3, setNumero3,
    numero4, setNumero4,
    numero5, setNumero5,
    subtotal,
    descuento,  
    total,
    hacerCalculo,
    limpiar
  };
};

export default useCalcular;
