import { useState } from "react";

const TeamForm = ({ onCreate, userEmail }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [members, setMembers] = useState("");
    const [errors, setErrors] = useState({});

    const maxNameLength = 30;
    const maxDescriptionLength = 150;

    const validateForm = () => {
        const newErrors = {};

        if (!name) {
            newErrors.name = "El nombre del equipo es obligatorio.";
        } else if (name.length > maxNameLength) {
            newErrors.name = `El nombre no debe exceder los ${maxNameLength} caracteres.`;
        }

        if (!description) {
            newErrors.description = "La descripción del equipo es obligatoria.";
        } else if (description.length > maxDescriptionLength) {
            newErrors.description = `La descripción no debe exceder los ${maxDescriptionLength} caracteres.`;
        }

        const memberEmails = members.split(",").map(email => email.trim()).filter(Boolean);
        if (memberEmails.length === 0) {
            newErrors.members = "Debe agregar al menos un miembro.";
        } else {
            const uniqueMembers = new Set(memberEmails);
            if (uniqueMembers.size !== memberEmails.length) {
                newErrors.members = "No se permiten miembros duplicados.";
            }
            if (memberEmails.includes(userEmail)) {
                newErrors.members = "El miembro no puede ser el mismo que el líder.";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const memberEmails = members.split(",").map(email => email.trim());
            onCreate({ name, description, members: memberEmails, leader: userEmail });
            setName("");
            setDescription("");
            setMembers("");
            setErrors({});
        }
    };

    return (
        <form onSubmit={handleSubmit} className="team-form">
            <div className="form-group">
                <label>Nombre del equipo:</label>
                <input
                    className="in"
                    type="text"
                    placeholder=""
                    value={name}
                    maxLength={maxNameLength}
                    onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <p className="error-message">{errors.name}</p>}
            </div>

            <div className="form-group">
                <label>Descripción del equipo:</label>
                <textarea
                    className="ta"
                    placeholder=""
                    value={description}
                    maxLength={maxDescriptionLength}
                    onChange={(e) => setDescription(e.target.value)}
                />
                {errors.description && <p className="error-message">{errors.description}</p>}
            </div>

            <div className="form-group">
                <label>Miembros (separados por comas):</label>
                <input
                    className="in"
                    type="text"
                    placeholder="john@example.com"
                    value={members}
                    onChange={(e) => setMembers(e.target.value)}
                />
                {errors.members && <p className="error-message">{errors.members}</p>}
            </div>

            <div className="form-group">
                <label>Líder del equipo: </label>
                <input
                    className="in in-lider"
                    type="text"
                    placeholder="Líder (correo electrónico)"
                    value={userEmail}
                    disabled
                />
            </div>

            <button type="submit" className="btn-addTeam">Crear Equipo</button>
        </form>
    );
};

export default TeamForm;
