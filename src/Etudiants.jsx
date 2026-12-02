
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    ADD_STUDENT,
    DELETE_STUDENT,
    UPDATE_STUDENT
} from "./redux/studentReducer";

export default function Etudiants() {

    // Redux
    const students = useSelector(state => state.students);
    const dispatch = useDispatch();

    // Local states
    const [form, setform] = useState({
        id: "",
        nom: "",
        prenom: "",
        filiere: ""
    });

    const [selectedId, setselectedId] = useState(null);
    const [editId, seteditId] = useState(null);

    // Changer les valeurs du formulaire
    function Changer(e) {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    // Ajouter ou Modifier
    function Ajouter() {

        const newStudent = { ...form };

        if (!form.id || !form.nom || !form.prenom || !form.filiere) {
            alert("Remplir tous les champs");
        }

        else if (editId !== null) {

            if (students.some(e => e.id === form.id && e.id !== editId)) {
                alert("ID existe déjà");
            }

            else {
                dispatch({
                    type: UPDATE_STUDENT,
                    payload: newStudent
                });

                seteditId(null);

                setform({
                    id: "",
                    nom: "",
                    prenom: "",
                    filiere: ""
                });
            }
        }

        else if (students.some(e => e.id === form.id)) {
            alert("ID existe déjà");
        }

        else {
            dispatch({
                type: ADD_STUDENT,
                payload: newStudent
            });

            setform({
                id: "",
                nom: "",
                prenom: "",
                filiere: ""
            });
        }
    }

    // Supprimer étudiant
    function Sup(id) {

        dispatch({
            type: DELETE_STUDENT,
            payload: id
        });

        if (selectedId === id) {
            setselectedId(null);
        }

        if (editId === id) {
            seteditId(null);

            setform({
                id: "",
                nom: "",
                prenom: "",
                filiere: ""
            });
        }
    }

    // Modifier étudiant
    function Modifier(e) {

        setform({
            id: e.id,
            nom: e.nom,
            prenom: e.prenom,
            filiere: e.filiere
        });

        seteditId(e.id);
    }

    // Selectionner ligne
    function Selectionner(id) {

        if (selectedId === id) {
            setselectedId(null);
        }
        else {
            setselectedId(id);
        }
    }

    // Supprimer ligne selectionnée
    function SupSelection() {

        if (selectedId === null) {
            alert("Selectionnez une ligne !");
        }
        else {
            Sup(selectedId);
        }
    }

    // Modifier ligne selectionnée
    function ModifSelection() {

        const etudiant = students.find(e => e.id === selectedId);

        if (etudiant) {
            Modifier(etudiant);
            setselectedId(null);
        }
        else {
            alert("Selectionnez une ligne !");
        }
    }

    return (
        <>
            <h1>Gestion des étudiants</h1>

            <h3>Formulaire</h3>

            <label>ID : </label>
            <input
                type="text"
                name="id"
                value={form.id}
                onChange={Changer}
            />

            <br /><br />

            <label>Nom : </label>
            <input
                type="text"
                name="nom"
                value={form.nom}
                onChange={Changer}
            />

            <br /><br />

            <label>Prénom : </label>
            <input
                type="text"
                name="prenom"
                value={form.prenom}
                onChange={Changer}
            />

            <br /><br />

            <label>Filière : </label>
            <input
                type="text"
                name="filiere"
                value={form.filiere}
                onChange={Changer}
            />

            <br /><br />

            <button onClick={Ajouter}>
                {editId !== null ? "Enregistrer" : "Ajouter"}
            </button>

            <h2>Liste des étudiants</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Filière</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map(e => (

                        <tr
                            key={e.id}
                            onClick={() => Selectionner(e.id)}
                            style={{
                                backgroundColor:
                                    selectedId === e.id ? "lightgreen" : "white",
                                cursor: "pointer"
                            }}
                        >
                            <td>{e.id}</td>
                            <td>{e.nom}</td>
                            <td>{e.prenom}</td>
                            <td>{e.filiere}</td>

                            <td>
                                <button onClick={(event) => {
                                    event.stopPropagation();
                                    Modifier(e);
                                    setselectedId(null);
                                }}>
                                    Modifier
                                </button>

                                <button onClick={(event) => {
                                    event.stopPropagation();
                                    Sup(e.id);
                                }}>
                                    Supp
                                </button>
                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>

            <br />

            <button onClick={SupSelection}>Supp</button>

            <button onClick={ModifSelection}>Modifier</button>
        </>
    );
}
