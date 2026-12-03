import Input from "./Input";

export default function Education({ id, school, degree, start, end, onSubmit }) {
    return (
        <div className="form-section">
            <div className="section-heading">
                <span>02</span>
                <h4>Formazione</h4>
            </div>

            <form id="education" action="#" onSubmit={onSubmit}>
                <Input
                    type="hidden"
                    name="id"
                    initialValue={id}
                >
                </Input>
                <Input
                    label="Scuola"
                    placeholder=""
                    value={school}
                    type="text"
                    name="school"
                ></Input>
                <Input
                    label="Titolo"
                    placeholder=""
                    value={degree}
                    type="text"
                    name="degree"
                ></Input>
                <div className="split-information">
                    <Input
                        label="Inizio"
                        placeholder=""
                        value={start}
                        type="date"
                        name="start"
                    ></Input>
                    <Input
                        label="Fine"
                        placeholder=""
                        value={end}
                        type="date"
                        name="end"
                    ></Input>
                </div>
                <button type="submit" >Salva</button>
                <button type="button" >Aggiungi un altro</button>
            </form>
        </div>
    );
}