import Input from "./Input";
import FormHeader from "./FormHeader"

export default function Education({ formCount, id, school, degree, start, end, onSubmit,handleDelete }) {
    return (
        <div className="form-section">
          

            <FormHeader 
                formCount={formCount}
                title="Formazione"
                onDelete={handleDelete}
                id={id}></FormHeader>

            <form action="#" onSubmit={onSubmit}>
                <Input
                    type="hidden"
                    name="id"
                    initialValue={id}
                >
                </Input>
                <Input
                    label="Scuola"
                    placeholder=""
                    initialValue={school}
                    type="text"
                    name="school"
                ></Input>
                <Input
                    label="Titolo"
                    placeholder=""
                    initialValue={degree}
                    type="text"
                    name="degree"
                ></Input>
                <div className="split-information">
                    <Input
                        label="Inizio"
                        placeholder=""
                        initialValue={start}
                        type="date"
                        name="start"
                    ></Input>
                    <Input
                        label="Fine"
                        placeholder=""
                        initialValue={end}
                        type="date"
                        name="end"
                    ></Input>
                </div>
                <button type="submit" >Salva</button>
            </form>
        </div>
    );
}
