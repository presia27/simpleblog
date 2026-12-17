'use client'

import { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import ToggleSwitch from "../toggleSwitch/ToggleSwitch";

const SESSION_STORAGE_KEY: string = "ejSessionImportData";

export default function Importer() {
  const router = useRouter();
  const [message, setMessage] = useState<string>('');
  // false - import articles only; true - import blog data file (replaces all blog posts with those contained in the upload)
  const [importBlogDataSwitch, setImportBlogDataSwitch] = useState<boolean>(false);

  const handleFile = async(e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    try {
      const data: unknown = JSON.parse(await file.text());
      if (importBlogDataSwitch) {
        if (window.confirm("Are you sure you want to replace all posts with those contained in the attached file?")) {
          localStorage.removeItem('ejBlogData');
          localStorage.setItem('ejBlogData', JSON.stringify(data));
          setMessage(`Loaded ${file.name}`);
          setTimeout(() => {
            window.location.reload();
          }, 500)
        } else {
          setMessage('File not loaded: Cancelled by user');
        }
      } else {
        sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
        setMessage(`Loaded ${file.name}`);
        setTimeout(() => {
          router.push(`/editor?sessionimport=true`);
        }, 500)
      }
    } catch {
      setMessage('Unable to load file.');
    } finally {
      input.value = '';
    }
  }

  return(
    <div className="p-2 border border-gray-400 rounded-sm">
      <div>
        <ToggleSwitch onChange={(c) => {setImportBlogDataSwitch(c)}} label="Import blog datafile (replaces all posts)" />
      </div>
      <input type="file" accept=".json,application/json" onChange={handleFile} className="border border-gray-400" />
      <p>{message}</p>
    </div>
  );
}
