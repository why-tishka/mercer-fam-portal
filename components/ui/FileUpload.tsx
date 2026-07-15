"use client";

import { Upload, ImageIcon } from "lucide-react";
import { useRef, useState } from "react";

type Props = {
  onChange?: (files: File[] | null) => void;
  multiple?: boolean;
  accept?: string[];
  maxSize?: number;
};

export default function FileUpload({
  onChange,
  multiple = true,
  accept,
  maxSize = 25 * 1024 * 1024,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);

  function emit(updated: File[]) {
    setFiles(updated);
    onChange?.(updated);
  }

  function addFiles(list: FileList | null) {
    if (!list) return;

    const arr = Array.from(list);

    const valid = arr.filter((file) => {
      if (maxSize && file.size > maxSize) return false;
      return true;
    });

    emit([...files, ...valid]);
  }

  function handleRemove(index: number) {
    const updated = files.filter((_, i) => i !== index);
    emit(updated);
  }

  function getFileIcon(file: File) {
  if (file.type.startsWith("image/")) {
    return "🖼️";
  }

  if (file.type.startsWith("video/")) {
    return "🎥";
  }

  return "📄";
}

  return (
    <div className="space-y-3">

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
        className="
  group
  relative
  cursor-pointer
  overflow-hidden
  rounded-3xl
  border-2
  border-dashed
  border-red-500/25
  bg-white/[0.04]
  p-10
  text-center
  backdrop-blur-2xl
  transition-all
  duration-300
  hover:border-red-500/60
  hover:bg-white/[0.06]
  hover:shadow-[0_0_40px_rgba(255,0,0,.18)]
"

      >
        <Upload
  className="
    mx-auto
    mb-4
    text-red-500
    transition-all
    duration-300
    group-hover:scale-110
    group-hover:rotate-6
  "
  size={48}
/>

        <p className="font-semibold">
          Перетащите файлы или нажмите
        </p>

        <p className="text-sm text-gray-400 mt-1">
          до 25 MB
        </p>
      </div>
<div
  className="
    absolute
    -right-20
    -top-20
    h-60
    w-60
    rounded-full
    bg-red-600/15
    blur-[100px]
    opacity-0
    transition-all
    duration-500
    group-hover:opacity-100
  "
/>
      <input
        ref={inputRef}
        hidden
        type="file"
        multiple={multiple}
        accept={accept?.join(",")}
        onChange={(e) => addFiles(e.target.files)}
/>
        {files.length > 0 && (
  <p className="mt-3 text-sm text-gray-400">
    Выбрано файлов: <span className="font-semibold">{files.length}</span>
  </p>
)}

      {files.length > 0 && (
  <p className="text-sm text-gray-400">
    Общий размер:{" "}
    <span className="font-semibold">
      {(
        files.reduce((sum, file) => sum + file.size, 0) /
        1024 /
        1024
      ).toFixed(2)}{" "}
      MB
    </span>
  </p>
)}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, i) => (
            <div
              key={i}
              className="
  flex
  items-center
  justify-between
  rounded-2xl
  border
  border-red-500/15
  bg-white/[0.03]
  px-4
  py-3
  text-sm
  text-gray-300
  transition
  hover:border-red-500/35
"
            >
              <div className="flex items-center gap-2">

  <span className="text-lg">
    {getFileIcon(file)}
  </span>

  <span>
    {file.name}
  </span>

</div>

              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                text-red-500
                transition-all
                duration-300
                hover:bg-red-500/20
                hover:text-white
                hover:rotate-90
                "
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}