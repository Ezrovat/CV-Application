import Input from "./Input";

export default function Experience({id,company, position, start, end, description, onSubmit}) {
    return (
        <div className="form-section">
            <div className="section-heading">
                <span>03</span>
                <h4>Esperienza</h4>
            </div>

            <form action="#" onSubmit={onSubmit}>
                <Input
                    type="hidden"
                    name="id"
                    initialValue={id}
                ></Input>
                <Input
                    label="Azienda"
                    placeholder=""
                    value={company}
                    type="text"
                    name="company"
                ></Input>
                <Input
                    label="Ruolo"
                    placeholder=""
                    value={position}
                    type="text"
                    name="position"
                ></Input>
                <div className="split-information">
                    <Input
                        label="Da"
                        placeholder=""
                        value={start}
                        type="date"
                    ></Input>
                    <Input
                        label="A"
                        placeholder=""
                        value={end}
                        type="date"
                    ></Input>
                </div>
                <Input
                    label="Responsabilità principali"
                    placeholder=""
                    value={description}
                    type="text"
                    name="description"
                ></Input>
                <button type="submit">Salva</button>
            </form>
        </div>
    );
}