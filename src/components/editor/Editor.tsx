'use client'

import { useEffect, useRef } from "react";
import type EditorJS from "@editorjs/editorjs";

// ==] Resources and references [==]
// https://dev.to/sumankalia/how-to-integrate-editorjs-in-reactjs-2l6l
// https://www.xjavascript.com/blog/editor-js-typescript/
// ...and Claude helped with some of the debugging.

interface IEditorProps {
  savedDataSource: EditorJS.OutputData | null;
  saveHandler: (updates: EditorJS.OutputData) => void;
}

export function Editor({savedDataSource, saveHandler}: IEditorProps) {
  const editorInstance = useRef<EditorJS | null>(null);

  useEffect(() => {
    let cancelled = false;
    let editor: EditorJS | null = null;
    const init = async () => {
      const { default: EditorJS } = await import('@editorjs/editorjs');
      const { default: Header } = await import('@editorjs/header')
      const { default: List } = await import('@editorjs/list');
      const { default: Quote } = await import('@editorjs/quote');
      const { default: SimpleImage } = await import('@editorjs/simple-image');
      const { default: Embed } = await import('@editorjs/embed');
      if (cancelled) return;

      // saved data
      let savedData;
      if (savedDataSource) {
        savedData = savedDataSource
      }

      editor = new EditorJS({
        holder: 'editorjsmain',
        onReady: () => {
          editorInstance.current = editor
        },
        onChange: async () => {
          const content = await editor?.saver.save();
          if (content) saveHandler(content)
        },
        tools: {
          header: Header,
          list: List,
          quote: Quote,
          image: SimpleImage,
          embed: {
            class: Embed,
            inlineToolbar: true,
            config: {
              services: {
                youtube: true,
                instagram: true,
                facebook: true,
                twitter: true,
                twitch: true,
                imgur: true,
                reddit: true,
                figma: true
              }
            }
          }
        },

        data: savedData
      });
    }

    init().catch(console.error);


    return () => {
      cancelled = true;
      editorInstance.current = null;
      const current = editor;
      current?.isReady.then(() => current.destroy()).catch(console.error);
    }
  }, [savedDataSource])
  
  return (
    <><div id='editorjsmain' className="ejclass"></div></>
  )
}