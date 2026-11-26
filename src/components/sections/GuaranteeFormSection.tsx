import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { formatBrazilPhone, isValidBrazilPhone } from "@/src/lib/phoneMask";
import { leadsRepository } from "@/src/services/leadsAdapter";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Digite seu nome com pelo menos 2 caracteres.")
    .max(80, "Nome muito longo."),
  whatsapp: z
    .string()
    .refine(isValidBrazilPhone, "Informe um WhatsApp válido com DDD (ex.: (11) 99999-9999)."),
  businessType: z.string().min(1, "Selecione o tipo de negócio."),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function GuaranteeFormSection() {
  const { guarantee, whatsapp } = SITE_CONFIG;
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [savedName, setSavedName] = useState<string>("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      businessType: "",
    },
  });

  const slotsFilled = Math.max(0, guarantee.slots.total - guarantee.slots.remaining);
  const progressPercent = Math.round((slotsFilled / guarantee.slots.total) * 100);

  const onSubmit = async (values: LeadFormValues) => {
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      await leadsRepository.saveLead({
        name: values.name,
        whatsapp: values.whatsapp,
        businessType: values.businessType,
        source: "guarantee_form",
      });

      trackEvent("lead_form_submit", {
        niche: values.businessType,
        location: "guarantee_form",
      });

      setSavedName(values.name.trim());
      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
      setErrorMessage(
        "Não foi possível salvar agora. Tente novamente ou fale direto no WhatsApp."
      );
    }
  };

  const fallbackWhatsappUrl = whatsapp.buildUrl(
    savedName
      ? `Olá! Sou ${savedName}, acabei de enviar meus dados no site da Reflexsus e quero confirmar minha vaga.`
      : "Olá! Quero saber mais sobre a garantia de 20 leads no 1º mês da Reflexsus."
  );

  return (
    <section id="contato" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Guarantee & Monthly Slots */}
          <div className="space-y-6 lg:col-span-6">
            <div className="glass-card rounded-[26px] border-[#D4AF6A]/35 p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-3 py-1 text-xs font-semibold text-[#D4AF6A]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{guarantee.eyebrow}</span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-white/95 sm:text-3xl text-balance">
                {guarantee.headline}
              </h2>

              <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/80">
                {guarantee.criterion}
              </p>
            </div>

            {/* Slots Block */}
            <div className="glass-card rounded-[24px] p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-white/90">{guarantee.slots.label}</p>
                <span className="font-display text-base font-bold text-[#D4AF6A] tabular-nums">
                  {guarantee.slots.remaining} de {guarantee.slots.total} disponíveis
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={guarantee.slots.total}
                aria-valuenow={slotsFilled}
                aria-label="Vagas preenchidas este mês"
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="h-full rounded-full bg-[#D4AF6A]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-white/55">
                {guarantee.slots.note}
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="glass-card rounded-[26px] p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-white/95 sm:text-2xl">
              {guarantee.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-white/65">{guarantee.formSubtitle}</p>

            {submitStatus === "success" ? (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      Recebemos seu contato, {savedName}!
                    </p>
                    <p className="mt-1 text-sm text-white/75">
                      Seus dados foram salvos. Se preferir adiantar o atendimento agora mesmo,
                      chame direto no WhatsApp abaixo.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild size="default">
                    <a
                      href={fallbackWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("cta_click", {
                          label: "Abrir WhatsApp após formulário",
                          location: "form_success",
                        })
                      }
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Chamar no WhatsApp agora</span>
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="default"
                    onClick={() => setSubmitStatus("idle")}
                  >
                    Enviar outro contato
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="lead-name" className="mb-1.5 block text-xs font-medium text-white/80">
                    Seu nome
                  </label>
                  <Input
                    id="lead-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ex.: Mariana Alves"
                    aria-invalid={Boolean(errors.name)}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-whatsapp"
                    className="mb-1.5 block text-xs font-medium text-white/80"
                  >
                    Seu WhatsApp (com DDD)
                  </label>
                  <Controller
                    name="whatsapp"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="lead-whatsapp"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="(11) 99999-9999"
                        aria-invalid={Boolean(errors.whatsapp)}
                        value={field.value}
                        onChange={(e) => field.onChange(formatBrazilPhone(e.target.value))}
                        onBlur={field.onBlur}
                      />
                    )}
                  />
                  {errors.whatsapp && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.whatsapp.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-business"
                    className="mb-1.5 block text-xs font-medium text-white/80"
                  >
                    Tipo de negócio
                  </label>
                  <Controller
                    name="businessType"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          id="lead-business"
                          aria-invalid={Boolean(errors.businessType)}
                        >
                          <SelectValue placeholder="Selecione seu segmento" />
                        </SelectTrigger>
                        <SelectContent>
                          {guarantee.businessTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.businessType && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.businessType.message}
                    </p>
                  )}
                </div>

                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitStatus === "loading"}
                  className="w-full"
                >
                  {submitStatus === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Enviando…</span>
                    </>
                  ) : (
                    <span>Solicitar implantação com garantia</span>
                  )}
                </Button>
              </form>
            )}

            <div className="mt-5 border-t border-white/10 pt-4 text-center">
              <a
                href={fallbackWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "Link alternativo WhatsApp",
                    location: "form_footer",
                  })
                }
                className="inline-flex min-h-[40px] items-center justify-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Prefere pular o formulário? Falar direto no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
