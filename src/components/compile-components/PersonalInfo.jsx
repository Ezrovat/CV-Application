import Input from "./Input";
import FormHeader from "./FormHeader";

export default function PersonalInfo({formCount, name, surname, email, phone, isDialog, onSubmit}) {
    return (
        <div className="form-section">

            <FormHeader 
                formCount={formCount}
                title="Informazioni personali"
                showDel={false}
            >
            </FormHeader>

            <form id="personal-info" action="#" onSubmit={onSubmit} >

                <div className="split-information">
                    <Input
                        label="Nome"
                        placeholder=""
                        initialValue={name}
                        type="text"
                        name="name">
                    </Input>
                    <Input
                        label="Cognome"
                        initialValue={surname}
                        placeholder=""
                        type="text"
                        name="surname">
                    </Input>
                </div>
                <div className="split-information">
                    <Input
                        label="Email"
                        initialValue={email}
                        placeholder=""
                        type="email"
                        name="email">
                    </Input>
                    <Input
                        label="Telefono"
                        initialValue={phone}
                        placeholder=""
                        type="tel"
                        name="phone">
                    </Input>
                </div>
                <button type="submit">Salva</button>
            </form>
        
        </div>
    )
}
