import { Award, CheckCircle2, ClipboardList, IndianRupee } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";

import { formatInr } from "../data/sources-data";
import type {
  AdditionalFeeRecord,
  AdmissionProcessRecord,
  FaqRecord,
  ScholarshipRecord,
  SemesterFeeRecord,
} from "../types";
import { UniversityFaqSection } from "./university-faq-section";

const FEE_CATEGORY_LABEL: Record<AdditionalFeeRecord["category"], string> = {
  application: "Application Fee",
  registration: "Registration / Admission Fee",
  examination: "Examination Fee",
  other: "Other Fee / Deposit",
};

export function AdditionalFeesSection({
  additionalFees,
}: {
  additionalFees: readonly AdditionalFeeRecord[];
}) {
  if (additionalFees.length === 0) return null;

  return (
    <Card variant="outline">
      <CardBody className="p-5 sm:p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-ink-strong">
          <IndianRupee aria-hidden="true" className="size-5 text-primary" />
          Application, Registration, Examination & Other Charges
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                <th className="py-2.5 pr-4">Fee Type</th>
                <th className="py-2.5 pr-4">Charge</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5">Frequency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {additionalFees.map((fee) => (
                <tr key={fee.id} className="align-top">
                  <td className="py-3 pr-4">
                    <Badge variant="neutral">{FEE_CATEGORY_LABEL[fee.category]}</Badge>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-ink-strong">{fee.label}</p>
                    {fee.notes ? <p className="mt-1 text-xs text-ink-muted">{fee.notes}</p> : null}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-navy">{fee.amountDisplay}</td>
                  <td className="py-3 text-xs text-ink-muted">{fee.frequency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardBody>
    </Card>
  );
}

export function SemesterFeeScheduleSection({
  semesterFees,
  verifiedTotalTuition,
  tuitionSummaryText,
  emiSummaryText,
  verifiedOn,
}: {
  semesterFees: readonly SemesterFeeRecord[];
  verifiedTotalTuition?: number | undefined;
  tuitionSummaryText: string;
  emiSummaryText?: string | undefined;
  verifiedOn: string;
}) {
  const hasComponents = semesterFees.some((f) => f.components && f.components.length > 0);

  return (
    <Card variant="outline">
      <CardBody className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-ink-strong">
              Semester-Wise Tuition & Fee Schedule
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Verified Tuition Summary:{" "}
              <span className="font-semibold text-navy">{tuitionSummaryText}</span>
            </p>
          </div>
          {emiSummaryText ? <Badge variant="success">{emiSummaryText}</Badge> : null}
        </div>

        {semesterFees.length === 0 ? (
          <div className="mt-4 rounded-control border border-border bg-surface-page p-4 text-sm">
            {verifiedTotalTuition !== undefined ? (
              <>
                <p className="font-semibold text-navy">
                  Published Total Fee: {formatInr(verifiedTotalTuition)}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  This programme lists a lump-sum tuition structure ({tuitionSummaryText}) without
                  an itemized term-by-term or instalment breakdown. Contact CollegeAll admissions to
                  confirm applicable taxes and tranche dates.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-navy">Contact for Fee Details</p>
                <p className="mt-1 text-xs text-ink-muted">
                  Detailed semester-by-semester tuition figures are not published for this program (
                  {tuitionSummaryText}). Contact CollegeAll admissions to obtain the verified fee
                  schedule.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                  <th className="py-2.5 pr-4">Term / Semester</th>
                  {hasComponents ? <th className="py-2.5 pr-4">Itemized Breakdown</th> : null}
                  <th className="py-2.5 pr-4">Tuition Fee</th>
                  <th className="py-2.5">Term Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {semesterFees.map((sem) => (
                  <tr key={sem.id} className="align-top">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-ink-strong">{sem.termLabel}</p>
                      {sem.durationLabel ? (
                        <p className="text-xs text-ink-subtle">{sem.durationLabel}</p>
                      ) : null}
                    </td>
                    {hasComponents ? (
                      <td className="py-3 pr-4 text-xs text-ink-muted">
                        {sem.components ? (
                          <ul className="space-y-1">
                            {sem.components.map((comp) => (
                              <li key={comp.label} className="flex justify-between gap-4">
                                <span>{comp.label}</span>
                                <span className="font-medium text-ink-strong">
                                  {formatInr(comp.amount)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span>—</span>
                        )}
                      </td>
                    ) : null}
                    <td className="py-3 pr-4 font-semibold text-ink-strong">
                      {sem.tuitionAmount !== undefined
                        ? formatInr(sem.tuitionAmount)
                        : "Contact for Fee Details"}
                    </td>
                    <td className="py-3 font-bold text-primary">
                      {sem.termGrandTotal !== undefined
                        ? formatInr(sem.termGrandTotal)
                        : "Contact for Fee Details"}
                    </td>
                  </tr>
                ))}
              </tbody>
              {verifiedTotalTuition !== undefined ? (
                <tfoot>
                  <tr className="border-t-2 border-navy/15 bg-surface-sky/50">
                    <td colSpan={hasComponents ? 2 : 1} className="px-3 py-3 font-bold text-navy">
                      Verified Base Total Tuition
                    </td>
                    <td className="py-3 pr-4 font-bold text-navy">
                      {formatInr(verifiedTotalTuition)}
                    </td>
                    <td className="py-3 text-xs text-ink-muted">Updated {verifiedOn}</td>
                  </tr>
                </tfoot>
              ) : null}
            </table>
            {semesterFees[0]?.note ? (
              <p className="mt-3 text-xs text-ink-muted">{semesterFees[0].note}</p>
            ) : null}
          </div>
        )}
      </CardBody>
    </Card>
  );
}

export function ScholarshipsSection({
  scholarships,
}: {
  scholarships: readonly ScholarshipRecord[];
}) {
  if (scholarships.length === 0) return null;

  return (
    <Card variant="outline">
      <CardBody className="p-5 sm:p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-ink-strong">
          <Award aria-hidden="true" className="size-5 text-primary" />
          Scholarships & Financial Support
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-control border border-border bg-surface-page p-4"
            >
              <div>
                <p className="text-sm font-bold text-ink-strong">{item.name}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{item.benefit}</p>
                {item.eligibilityNotes ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.eligibilityNotes}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

export function AdmissionProcessSection({
  admissions,
}: {
  admissions: readonly AdmissionProcessRecord[];
}) {
  if (admissions.length === 0) return null;

  return (
    <div className="space-y-4">
      {admissions.map((adm) => (
        <Card key={adm.id} variant="outline">
          <CardBody className="p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink-strong">
              <ClipboardList aria-hidden="true" className="size-5 text-primary" />
              Admission Process
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">{adm.overview}</p>

            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {adm.steps.map((step) => (
                <li
                  key={step.stepNumber}
                  className="rounded-control border border-border bg-surface-page p-4"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-ink-inverse">
                    {step.stepNumber}
                  </span>
                  <p className="mt-2.5 text-sm font-bold text-ink-strong">{step.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{step.description}</p>
                </li>
              ))}
            </ol>

            {adm.importantDates && adm.importantDates.length > 0 ? (
              <div className="mt-5 rounded-control border border-border bg-surface-sky/50 p-4">
                <p className="text-xs font-bold tracking-wide text-navy uppercase">
                  Published Admission Timeline
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {adm.importantDates.map((d) => (
                    <div key={d.label} className="text-xs">
                      <span className="block text-ink-subtle">{d.label}</span>
                      <span className="font-semibold text-ink-strong">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {adm.requiredDocuments && adm.requiredDocuments.length > 0 ? (
              <div className="mt-4">
                <p className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                  Documents Required
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {adm.requiredDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-page px-3 py-1 text-xs text-ink-muted ring-1 ring-border"
                    >
                      <CheckCircle2 aria-hidden="true" className="size-3.5 text-primary" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </CardBody>
        </Card>
      ))}
    </div>
  );
}

export function FaqListSection({ faqs }: { faqs: readonly FaqRecord[] }) {
  return <UniversityFaqSection faqs={faqs} />;
}
