import Form from 'react-bootstrap/Form';

// Campo de formulario reutilizable: etiqueta, control y mensaje de error.
// `ayuda` es un texto opcional bajo el control; el resto de las propiedades
// (type, value, onChange, maxLength, autoComplete...) pasa directo al Form.Control.
// aria-describedby asocia el texto de ayuda y el mensaje de error al campo,
// para que los lectores de pantalla los lean junto con la etiqueta.
function CampoFormulario({ id, etiqueta, error, ayuda, ...propsControl }) {
  const idAyuda = ayuda ? `${id}-ayuda` : null;
  const idError = error ? `${id}-error` : null;
  const descripcion = [idAyuda, idError].filter(Boolean).join(' ') || undefined;

  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>{etiqueta}</Form.Label>
      <Form.Control
        isInvalid={Boolean(error)}
        aria-describedby={descripcion}
        {...propsControl}
      />
      {ayuda && <Form.Text id={idAyuda}>{ayuda}</Form.Text>}
      <Form.Control.Feedback type="invalid" id={idError || undefined}>
        {error}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

export default CampoFormulario;
