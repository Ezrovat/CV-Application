import FormHeader from "./FormHeader";
import Input from "./Input";

export default function Experience({formCount,id,company, position, start, end, description, onSubmit, handleDelete }) {
    return (
        <div className="form-section">
            <FormHeader 
                formCount={formCount}
                title="Esperienza"
                onDelete={handleDelete}
                id={id}
            >
            </FormHeader>

            <form action="#" onSubmit={onSubmit}>
                <Input
                    type="hidden"
                    name="id"
                    initialValue={id}
                ></Input>
                <Input
                    label="Azienda"
                    placeholder=""
                    initialValue={company}
                    type="text"
                    name="company"
                ></Input>
                <Input
                    label="Ruolo"
                    placeholder=""
                    initialValue={position}
                    type="text"
                    name="position"
                ></Input>
                <div className="split-information">
                    <Input
                        label="Da"
                        placeholder=""
                        name="start"
                        initialValue={start}
                        type="date"
                    ></Input>
                    <Input
                        label="A"
                        placeholder=""
                        name="end"
                        initialValue={end}
                        type="date"
                    ></Input>
                </div>
                <Input
                    label="Responsabilità principali"
                    placeholder=""
                    initialValue={description}
                    type="textarea"
                    name="description"
                ></Input>
                <button type="submit">Salva</button>
            </form>
        </div>
    );
}
