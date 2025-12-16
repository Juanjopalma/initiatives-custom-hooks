import { useLocalStorage } from "./useLocalStorage";

function LocalStorageComponent() {
    const [name, setName] = useLocalStorage("username", "");

    return (
        <div>
            <h2>Hola, {name || "invitado"}</h2>

            <input
                placeholder="Escribe tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
        </div>
    )
}

export default LocalStorageComponent;