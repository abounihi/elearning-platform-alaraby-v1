"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    audience: "adulte",
    language: "arabe",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const { error } = await supabase.from("registrations").insert([
      {
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        audience: formData.audience,
        language: formData.language,
      },
    ]);

    if (error) {
      console.error(error);
      setErrorMessage(error.message);
      setStatus("error");
      return;
    }

    setStatus("success");

    setFormData({
      full_name: "",
      email: "",
      phone: "",
      audience: "adulte",
      language: "arabe",
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border p-6">
        <h1 className="text-3xl font-bold mb-2">Inscription</h1>
        <p className="text-zinc-600 mb-6">
          Remplissez ce formulaire pour rejoindre l’école.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom complet</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border px-4 py-3"
              placeholder="Votre nom complet"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border px-4 py-3"
              placeholder="votre@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Téléphone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
              placeholder="+33 ..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Public</label>
            <select
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            >
              <option value="adulte">Adulte</option>
              <option value="enfant">Enfant</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Langue souhaitée</label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            >
              <option value="arabe">Arabe</option>
              <option value="anglais">Anglais</option>
              <option value="les deux">Les deux</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-black text-white py-3 font-medium hover:bg-zinc-800 disabled:opacity-50"
          >
            {status === "loading" ? "Envoi..." : "S'inscrire"}
          </button>
        </form>

        {status === "success" && (
          <p className="mt-4 text-green-600 font-medium">
            Inscription enregistrée avec succès.
          </p>
        )}

        {status === "error" && (
          <p className="mt-4 text-red-600">
            Erreur : {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}