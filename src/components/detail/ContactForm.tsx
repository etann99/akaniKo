import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { t, tx } from "@/lib/i18n";

type Props = { listingTitle: string; agent: string };

export function ContactForm({ listingTitle, agent }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    tx("form_message_default", { title: listingTitle })
  );
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success(tx("form_toast_success", { agent }), {
        description: t.form_toast_description,
      });
      setName("");
      setEmail("");
      setPhone("");
      setLoading(false);
    }, 600);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="c-name" style={{ color: "var(--ink-faint)", fontSize: "0.65rem" }}>{t.form_name_label}</Label>
        <Input
          id="c-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.form_name_placeholder}
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-email" style={{ color: "var(--ink-faint)", fontSize: "0.65rem" }}>{t.form_email_label}</Label>
          <Input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.form_email_placeholder}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-phone" style={{ color: "var(--ink-faint)", fontSize: "0.65rem" }}>{t.form_phone_label}</Label>
          <Input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.form_phone_placeholder}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-msg" style={{ color: "var(--ink-faint)", fontSize: "0.65rem" }}>{t.form_message_label}</Label>
        <Textarea
          id="c-msg"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full transition-all hover:opacity-80"
        style={{
          background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
          color: "#fff",
          boxShadow: "0 0 16px var(--accent-glow)",
          border: "none",
        }}
      >
        {loading ? t.form_submit_loading : t.form_submit}
      </Button>
      <p
        className="text-center text-[11px]"
        style={{ color: "var(--ink-faint)" }}
      >
        {tx("form_disclaimer", { agent })}
      </p>
    </form>
  );
}
