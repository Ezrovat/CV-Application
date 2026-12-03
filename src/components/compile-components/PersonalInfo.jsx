import Input from "./Input";

export default function PersonalInfo({name, surname, email, phone, isDialog, onSubmit}) {
    return (
        <div className="form-section">

            <div className="section-heading">
                <span>01</span> 
                <h4>Informazioni personali</h4>
            </div>

            <form id="personal-info" action="#" onSubmit={onSubmit} >

                <div className="split-information">
                    <Input
                        label="Nome"
                        placeholder=""
                        value={name}
                        type="text"
                        name="name">
                    </Input>
                    <Input
                        label="Cognome"
                        value={surname}
                        placeholder=""
                        type="text"
                        name="surname">
                    </Input>
                </div>
                <div className="split-information">
                    <Input
                        label="Email"
                        value={email}
                        placeholder=""
                        type="email"
                        name="email">
                    </Input>
                    <Input
                        label="Telefono"
                        value={phone}
                        placeholder=""
                        type="tel"
                        name="phone">
                    </Input>
                </div>
                <button type="submit" >Salva</button>
            </form>
        
        </div>
    )
}