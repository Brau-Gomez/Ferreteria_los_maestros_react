// Formulario de contacto. Presentacional: los datos, los errores y las
// funciones llegan por props desde ContactoContainer.
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import CampoFormulario from '@/components/molecules/CampoFormulario.jsx';

function FormularioContacto({ datos, errores, mensaje, onCambio, onEnviar }) {
  return (
    <Card className="contacto-formulario">
      <Card.Body className="p-4">
        <Form noValidate onSubmit={onEnviar}>
          <CampoFormulario
            id="contacto-nombre"
            etiqueta="Nombre completo"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Ej: Juan Pérez González"
            value={datos.nombre}
            error={errores.nombre}
            onChange={(evento) => onCambio('nombre', evento.target.value)}
          />

          <CampoFormulario
            id="contacto-correo"
            etiqueta="Correo electrónico"
            type="email"
            required
            maxLength={100}
            autoComplete="email"
            placeholder="Ej: nombre@duocuc.cl"
            value={datos.correo}
            error={errores.correo}
            onChange={(evento) => onCambio('correo', evento.target.value)}
          />

          <CampoFormulario
            id="contacto-comentario"
            etiqueta="Comentario"
            as="textarea"
            required
            rows={5}
            maxLength={500}
            placeholder="Cuéntanos tu consulta"
            value={datos.comentario}
            error={errores.comentario}
            onChange={(evento) => onCambio('comentario', evento.target.value)}
          />

          {mensaje && (
            <Alert variant="success" role="status">
              {mensaje}
            </Alert>
          )}

          <Button type="submit" variant="warning" className="w-100">
            Enviar consulta
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default FormularioContacto;