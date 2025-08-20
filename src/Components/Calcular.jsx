import useCalcular from "../hooks/useCalcular";

const Calcular = () => {
  const {
    numero1, setNumero1,
    numero2, setNumero2,
    numero3, setNumero3,
    numero4, setNumero4,
    numero5, setNumero5,
    subtotal, descuento, total,
    hacerCalculo, limpiar   
  } = useCalcular();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Ingrese el precio del primer producto:</label>
          <input
            type="number"
            className="form-control"
            value={numero1}
            onChange={(e) => setNumero1(e.target.value)}
          />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Ingrese el precio del segundo producto:</label>
          <input
            type="number"
            className="form-control"
            value={numero2}
            onChange={(e) => setNumero2(e.target.value)}
          />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Ingrese el precio del tercer producto:</label>
          <input
            type="number"
            className="form-control"
            value={numero3} 
            onChange={(e) => setNumero3(e.target.value)}
          />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Ingrese el precio del cuarto producto:</label>
          <input
            type="number"
            className="form-control"
            value={numero4} 
            onChange={(e) => setNumero4(e.target.value)}
          />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Ingrese el precio del quinto producto:</label>
          <input
            type="number"
            className="form-control"
            value={numero5}  
            onChange={(e) => setNumero5(e.target.value)}
          />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3 d-flex gap-2">
          <button className="btn btn-success" onClick={hacerCalculo}>Calcular</button>
          <button className="btn btn-danger" onClick={limpiar}>Limpiar</button>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Subtotal:</label>
          <input className="form-control" value={subtotal} readOnly />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Descuento:</label>
          <input className="form-control" value={descuento} readOnly />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label className="form-label">Total:</label>
          <input className="form-control" value={total} readOnly />
        </div>
      </div>
    </div>
  );
};

export default Calcular;
