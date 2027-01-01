import { useRef } from "react";
import useForm from "../dataHooks/useForm.js";
import useData from "../data";
import { API_URL } from "../api";
import FormSuccess from "./FormSuccess.js";
import { Button, Col, FormGroup, Input, Row, Label } from "reactstrap";
import Loader from "./Loader.js";

// Emailed to ILPlatform by the Curriculum app (Api::PublicController#create_contact).
const FORM_ENDPOINT = `${API_URL}/contact`;

const Form = () => {
  const data = useData()?.contact;

  const formElement = useRef(null);

  const { handleSubmit, status } = useForm({ form: formElement });

  if (status === "success") {
    return <FormSuccess />;
  }

  return (
    <form
      action={FORM_ENDPOINT}
      onSubmit={handleSubmit}
      method="POST"
      ref={formElement}
    >
      <FormGroup className={`text-left`}>
        <Label for="name" className="mb-0 ml-2 pb-0">
          {data.name}
        </Label>
        <Input
          placeholder="John Doe"
          name="name"
          id="name"
          type="text"
          maxLength="100"
          required
          className="mx-2 mt-0"
        />
      </FormGroup>
      <FormGroup className={`text-left`}>
        <Label for="email" className="mb-0 ml-2 pb-0">
          {data.email}
        </Label>
        <Input
          placeholder="john.doe@mail.com"
          name="email"
          id="email"
          type="email"
          maxLength="200"
          required
          className="mx-2 mt-0"
        />
      </FormGroup>
      <FormGroup className={`text-left`}>
        <Label for="phone" className="mb-0 ml-2 pb-0">
          {data.phone}
        </Label>
        <Input
          placeholder="0123 45 67 89"
          name="phone"
          id="phone"
          type="tel"
          maxLength="50"
          className="mx-2 mt-0"
        />
      </FormGroup>
      <FormGroup className={`text-left`}>
        <Label for="message" className="mb-0 ml-2 pb-0">
          {data.message}
        </Label>
        <Input
          placeholder={data["message_placeholder"]}
          name="message"
          id="message"
          rows="3"
          maxLength="5000"
          required
          type="textarea"
          className="mx-2 mt-0"
        />
      </FormGroup>
      {status === "error" && (
        <p className="text-danger mx-2" role="alert">
          {data.error} <a href="mailto:info@ilplatform.be">info@ilplatform.be</a>
        </p>
      )}
      <Row>
        <Col className="ml-auto mr-auto" md="6">
          <Button
            outline
            block
            type="submit"
            className="m-2"
            color="secondary"
            disabled={status === "loading"}
          >
            {status === "loading" ? <Loader small={true} /> : data.send}
          </Button>
          <div
            style={{
              textIndent: "-99999px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              position: "absolute",
            }}
            aria-hidden="true"
          >
            <input
              type="text"
              name="_gotcha"
              tabIndex="-1"
              autoComplete="off"
            />
          </div>
        </Col>
      </Row>
    </form>
  );
};

export default Form;
