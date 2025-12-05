import React from 'react';
import { Link } from 'react-router-dom';

export default function CreateInformationForm() {
    return (
        <div className="create-account-form">
            <h2>Créer un compte</h2>
            <form>
                <div>
                    <label htmlFor="name">Nom:</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div>
                    <label htmlFor="password">Mot de passe:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <div>
                    <label htmlFor="confirmPassword">Confirmer le mot de passe:</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" required />
                </div>
                <button type="submit">Créer le compte</button>
            </form>
            <p>
                <Link to="/login">Déjà un compte? Se connecter</Link>
            </p>
        </div>
    );
}

