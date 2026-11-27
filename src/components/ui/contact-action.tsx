"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import business from "@/config/business.json";
import { getOrderUrl } from "@/lib/order";
import { CloseIcon } from "./icons";

/**
 * Tombol pertanyaan ke WhatsApp. Pada mode usaha dengan nomor valid, tombol
 * menjadi tautan wa.me. Selain itu (demo atau nomor kosong), tombol membuka
 * dialog pratinjau berisi pesan yang dapat disalin, tanpa mengirim apa pun.
 */
export function ContactAction({
  children,
  message,
  className = "button button-gold",
  label,
}: {
  children: ReactNode;
  message: string;
  className?: string;
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [feedback, setFeedback] = useState("");
  const href = getOrderUrl(business, message);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("Contoh pesan berhasil disalin.");
    } catch {
      messageField.current?.focus();
      messageField.current?.select();
      setFeedback(
        "Salin otomatis belum tersedia. Teks pesan sudah dipilih agar bisa disalin manual.",
      );
    }
  }

  if (href)
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ? `${label} (tab baru)` : undefined}
      >
        {children}
      </a>
    );

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={label}
        aria-haspopup="dialog"
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className="contact-dialog"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={() => setFeedback("")}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-content">
          <button
            className="icon-button dialog-close"
            type="button"
            aria-label="Tutup pratinjau pesan"
            onClick={() => dialog.current?.close()}
          >
            <CloseIcon />
          </button>
          <p className="eyebrow">Pratinjau pertanyaan</p>
          <h2 id={titleId} className="display">
            Dari etalase, langsung ke percakapan.
          </h2>
          <p id={descriptionId} className="dialog-note">
            {business.demo
              ? "Ini contoh alur pertanyaan. Tidak ada pesan yang dikirim ke toko nyata."
              : "Kontak toko belum tersedia. Salin pesan ini lalu hubungi toko secara langsung."}
          </p>
          <label className="message-label" htmlFor={`${titleId}-message`}>
            Contoh pesan WhatsApp
          </label>
          <textarea
            id={`${titleId}-message`}
            ref={messageField}
            readOnly
            value={message}
            rows={4}
          />
          <button
            className="button button-gold button-block"
            type="button"
            onClick={copyMessage}
          >
            Salin contoh pesan
          </button>
          <p className="copy-feedback" role="status" aria-live="polite">
            {feedback}
          </p>
        </div>
      </dialog>
    </>
  );
}
