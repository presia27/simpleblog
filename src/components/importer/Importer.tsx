'use client'

import { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";

const SESSION_STORAGE_KEY: string = "ejSessionImportData";

export default function Importer() {
  const router = useRouter();
  const [message, setMessage] = useState<string>('');

  const handleFile = async(e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    try {
      const data: unknown = JSON.parse(await file.text());
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
      setMessage(`Loaded ${file.name}`);
      setTimeout(() => {
        router.push(`/editor?sessionimport=true`);
      }, 500)
    } catch {
      setMessage('Unable to load file.');
    } finally {
      input.value = '';
    }
  }

  return(
    <div className="p-2 border border-gray-400 rounded-sm">
      <input type="file" accept=".json,application/json" onChange={handleFile} />
      <p>{message}</p>
    </div>
  );
}
