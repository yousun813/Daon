"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { unstable_rethrow } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"
import { submitInquiry } from "@/app/contact/actions"
import { LoadingButton } from "@/components/common/loading-button"
import { CustomerTypeToggle } from "@/components/contact/customer-type-toggle"
import {
  CONTROL_CLASS,
  FieldError,
  FormField,
} from "@/components/contact/form-field"
import { PhotoField } from "@/components/contact/photo-field"
import {
  ReferenceWorkNotice,
  type ReferenceWork,
} from "@/components/contact/reference-work"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { SiteContentMap } from "@/lib/data/site-content"
import { PURPOSE_LABELS, PURPOSES, type CustomerType } from "@/lib/enums"
import type { InquiryFieldErrors } from "@/lib/inquiry/types"
import { cn } from "@/lib/utils"
import {
  inquirySchema,
  type InquiryFormValues,
  type InquirySubmission,
} from "@/lib/validators"

interface InquiryFormProps {
  content: SiteContentMap
  categories: { id: string; name: string }[]
  defaultCustomerType: CustomerType
  work: ReferenceWork | null
  // 희망 납기 선택 가능한 첫 날짜 (YYYY-MM-DD)
  minDate: string
}

export function InquiryForm({
  content,
  categories,
  defaultCustomerType,
  work,
  minDate,
}: InquiryFormProps) {
  const [referenceWork, setReferenceWork] = useState(work)

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues, unknown, InquirySubmission>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      customerType: defaultCustomerType,
      name: "",
      contact: "",
      companyName: "",
      department: "",
      purpose: "",
      categoryId: work?.categoryId ?? "",
      quantity: "",
      desiredSize: "",
      desiredDate: "",
      budget: "",
      message: "",
      privacyConsent: false,
      inquiryType: "custom_order",
      workId: work?.id ?? "",
      website: "",
      clientToken: "",
    },
  })
  const customerType = useWatch({ control, name: "customerType" })

  // 중복 제출 방지 토큰. 실패 후 다시 보낼 때도 같은 값을 쓴다
  useEffect(() => {
    setValue("clientToken", crypto.randomUUID())
  }, [setValue])

  const text = (key: string) => content[`contact.${key}`] ?? ""

  function showFailure(message?: string) {
    toast.error(message ?? "문의를 보내지 못했습니다. 다시 시도해주세요.")
  }

  function applyFieldErrors(fieldErrors: InquiryFieldErrors) {
    Object.entries(fieldErrors).forEach(([field, message], index) => {
      setError(
        field as keyof InquiryFormValues,
        { type: "server", message },
        { shouldFocus: index === 0 },
      )
    })
  }

  async function onValid() {
    // 이전 실패 알림이 완료 화면에 남지 않게 닫는다
    toast.dismiss()
    try {
      // 서버가 같은 스키마로 다시 검증할 수 있도록 변환 전 값을 보낸다
      const result = await submitInquiry(getValues())

      // 성공하면 서버가 완료 페이지로 리디렉션한다
      if (result.ok) return

      if (result.fieldErrors) applyFieldErrors(result.fieldErrors)
      showFailure(result.message)
    } catch (error) {
      // 리디렉션 신호는 실패로 처리하지 않는다
      unstable_rethrow(error)
      showFailure()
    }
  }

  return (
    <form
      // 스크립트 실행 전에 제출되어도 입력값이 주소에 남지 않게 한다
      method="post"
      noValidate
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col gap-6"
    >
      <Controller
        control={control}
        name="customerType"
        render={({ field }) => (
          <CustomerTypeToggle
            label={text("form.typeLabel")}
            optionLabels={{
              personal: text("form.type.personal"),
              business: text("form.type.business"),
            }}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <p className="text-xs text-atelier-soft">{text("form.requiredNotice")}</p>

      {referenceWork && (
        <ReferenceWorkNotice
          work={referenceWork}
          label={text("form.work")}
          removeLabel={text("form.work.remove")}
          onRemove={() => {
            setReferenceWork(null)
            setValue("workId", "")
          }}
        />
      )}

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        {customerType === "business" && (
          <>
            <FormField
              id="inquiry-company"
              label={text("form.companyName")}
              required
              error={errors.companyName?.message}
            >
              {(props) => (
                <Input
                  {...props}
                  {...register("companyName")}
                  aria-required
                  autoComplete="organization"
                  className={CONTROL_CLASS}
                />
              )}
            </FormField>
            <FormField
              id="inquiry-department"
              label={text("form.department")}
              error={errors.department?.message}
            >
              {(props) => (
                <Input
                  {...props}
                  {...register("department")}
                  autoComplete="organization-title"
                  className={CONTROL_CLASS}
                />
              )}
            </FormField>
            <FormField
              id="inquiry-purpose"
              label={text("form.purpose")}
              error={errors.purpose?.message}
              className="sm:col-span-2"
            >
              {(props) => (
                <select
                  {...props}
                  {...register("purpose")}
                  className={CONTROL_CLASS}
                >
                  <option value="">{text("form.purpose.empty")}</option>
                  {PURPOSES.map((purpose) => (
                    <option key={purpose} value={purpose}>
                      {PURPOSE_LABELS[purpose]}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
          </>
        )}

        <FormField
          id="inquiry-name"
          label={text("form.name")}
          required
          error={errors.name?.message}
        >
          {(props) => (
            <Input
              {...props}
              {...register("name")}
              aria-required
              autoComplete="name"
              className={CONTROL_CLASS}
            />
          )}
        </FormField>
        <FormField
          id="inquiry-contact"
          label={text("form.contact")}
          required
          error={errors.contact?.message}
        >
          {(props) => (
            <Input
              {...props}
              {...register("contact")}
              aria-required
              autoComplete="email"
              autoCapitalize="none"
              placeholder={text("form.contact.placeholder")}
              className={CONTROL_CLASS}
            />
          )}
        </FormField>

        <FormField
          id="inquiry-category"
          label={text("form.category")}
          error={errors.categoryId?.message}
        >
          {(props) => (
            <select
              {...props}
              {...register("categoryId")}
              className={CONTROL_CLASS}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
              <option value="">{text("form.category.unknown")}</option>
            </select>
          )}
        </FormField>
        <FormField
          id="inquiry-quantity"
          label={text("form.quantity")}
          error={errors.quantity?.message}
        >
          {(props) => (
            <Input
              {...props}
              {...register("quantity")}
              autoComplete="off"
              placeholder={text("form.quantity.placeholder")}
              className={CONTROL_CLASS}
            />
          )}
        </FormField>

        <FormField
          id="inquiry-size"
          label={text("form.size")}
          error={errors.desiredSize?.message}
        >
          {(props) => (
            <Input
              {...props}
              {...register("desiredSize")}
              autoComplete="off"
              placeholder={text("form.size.placeholder")}
              className={CONTROL_CLASS}
            />
          )}
        </FormField>
        <FormField
          id="inquiry-date"
          label={text("form.date")}
          error={errors.desiredDate?.message}
        >
          {(props) => (
            <Input
              {...props}
              {...register("desiredDate")}
              type="date"
              min={minDate}
              className={cn(
                CONTROL_CLASS,
                // 달력 버튼에 포커스가 가도 입력란에 표시가 남게 한다
                "focus-within:ring-3 focus-within:ring-ring dark:scheme-dark",
              )}
            />
          )}
        </FormField>

        <FormField
          id="inquiry-budget"
          label={text("form.budget")}
          error={errors.budget?.message}
          className="sm:col-span-2"
        >
          {(props) => (
            <Input
              {...props}
              {...register("budget")}
              autoComplete="off"
              className={CONTROL_CLASS}
            />
          )}
        </FormField>
      </div>

      <PhotoField
        label={text("form.photo")}
        notice={text("form.photo.notice")}
      />

      <FormField
        id="inquiry-message"
        label={text("form.message")}
        required
        error={errors.message?.message}
      >
        {(props) => (
          <Textarea
            {...props}
            {...register("message")}
            aria-required
            className={cn(CONTROL_CLASS, "h-auto min-h-48 py-3")}
          />
        )}
      </FormField>

      <div className="space-y-2">
        <Controller
          control={control}
          name="privacyConsent"
          render={({ field }) => (
            <div className="flex items-start gap-3 text-sm break-keep">
              <Checkbox
                id="inquiry-consent"
                ref={field.ref}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-required
                aria-invalid={Boolean(errors.privacyConsent)}
                aria-describedby={
                  errors.privacyConsent ? "inquiry-consent-error" : undefined
                }
                className="mt-0.5 border-atelier-ink/50 data-[state=checked]:border-atelier-accent data-[state=checked]:bg-atelier-accent data-[state=checked]:text-atelier-accent-fg dark:data-[state=checked]:bg-atelier-accent"
              />
              <p>
                <label htmlFor="inquiry-consent" className="cursor-pointer">
                  {text("form.consent")}
                  <span aria-hidden="true"> *</span>
                </label>{" "}
                {/* 입력 중인 내용이 사라지지 않도록 새 창으로 연다 */}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="rounded-xs underline underline-offset-4 outline-hidden hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {text("form.consent.link")}
                </Link>
              </p>
            </div>
          )}
        />
        <FieldError
          id="inquiry-consent-error"
          message={errors.privacyConsent?.message}
        />
      </div>

      {/* 스팸 확인용 숨김 필드 (사람에게는 보이지 않는다) */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="inquiry-website">website</label>
        <input
          id="inquiry-website"
          {...register("website")}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <input type="hidden" {...register("clientToken")} />

      <LoadingButton
        type="submit"
        loading={isSubmitting}
        className="h-12 w-full rounded-full bg-atelier-accent text-base font-bold text-atelier-accent-fg hover:bg-atelier-accent/90"
      >
        {text("form.submit")}
      </LoadingButton>
    </form>
  )
}
