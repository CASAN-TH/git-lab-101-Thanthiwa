"use client";

import { useState } from "react";

type Step = 1 | 2 | 3;

const stepTitles: Record<Step, string> = {
  1: "ใบคำร้องขอรับรองเกษตรอินทรีย์",
  2: "การประเมินแหล่งผลิตพืชอินทรีย์",
  3: "การประเมินแหล่งผลิตปศุสัตว์อินทรีย์"
};

export default function HomePage() {
  const [step, setStep] = useState<Step>(1);

  const nextStep = () => setStep((prev) => Math.min((prev + 1) as Step, 3));
  const prevStep = () => setStep((prev) => Math.max((prev - 1) as Step, 1));

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-2xl bg-white p-6 shadow-xl sm:p-10">
      <header className="flex flex-col gap-2 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
          Earthsafe powered by AATSEA
        </p>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {step}. {stepTitles[step]}
        </h1>
        <p className="text-sm text-slate-600">
          กรอกข้อมูลให้ครบถ้วนในแต่ละหัวข้อ จากนั้นกดถัดไปเพื่อดำเนินการต่อ
        </p>
      </header>

      <ProgressIndicator currentStep={step} />

      <section className="space-y-10">
        {step === 1 && <OrganicApplicationForm />}
        {step === 2 && <CropInspectionForm />}
        {step === 3 && <AnimalInspectionForm />}
      </section>

      <footer className="flex flex-wrap justify-between gap-3">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          ย้อนกลับ
        </button>
        <div className="ml-auto flex items-center gap-3">
          {step < 3 ? (
            <button
              onClick={nextStep}
              className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-700"
            >
              หน้าถัดไป
            </button>
          ) : (
            <button className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-700">
              ส่งคำขอ
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

function ProgressIndicator({ currentStep }: { currentStep: Step }) {
  return (
    <ol className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
      {[1, 2, 3].map((value) => {
        const state =
          currentStep === value ? "current" : currentStep > value ? "done" : "todo";
        return (
          <li key={value} className="flex items-center gap-3 text-sm font-medium">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold transition ${
                state === "current"
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : state === "done"
                  ? "border-emerald-600 text-emerald-600"
                  : "border-slate-300 text-slate-400"
              }`}
            >
              {value}
            </span>
            <span className="hidden text-left text-xs text-slate-600 sm:block">
              {stepTitles[value as Step]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      {description ? <p className="text-sm text-slate-600">{description}</p> : null}
    </div>
  );
}

function Fieldset({
  legend,
  children
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4 rounded-xl border border-slate-200 p-6">
      <legend className="px-2 text-base font-semibold text-emerald-700">{legend}</legend>
      {children}
    </fieldset>
  );
}

function GridForm({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

function InputField({
  label,
  placeholder,
  type = "text",
  className,
  textArea
}: {
  label: string;
  placeholder?: string;
  type?: string;
  className?: string;
  textArea?: boolean;
}) {
  const baseClasses =
    "w-full rounded-lg border border-slate-200 px-4 py-2 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";
  return (
    <label className={`flex flex-col gap-1 text-sm font-medium text-slate-700 ${className ?? ""}`}>
      <span>{label}</span>
      {textArea ? (
        <textarea rows={4} placeholder={placeholder} className={baseClasses} />
      ) : (
        <input type={type} placeholder={placeholder} className={baseClasses} />
      )}
    </label>
  );
}

function CheckboxField({ label, subLabel }: { label: string; subLabel?: string }) {
  return (
    <label className="flex items-start gap-3 text-sm text-slate-700">
      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600" />
      <span>
        {label}
        {subLabel ? <span className="block text-xs text-slate-500">{subLabel}</span> : null}
      </span>
    </label>
  );
}

function OrganicApplicationForm() {
  return (
    <div className="space-y-8">
      <SectionHeading
        title="หัวข้อที่ 1: ใบคำร้องขอรับรองเกษตรอินทรีย์ของเกษตรกร"
        description="กรอกข้อมูลสำหรับการขอใบรับรองและการใช้เครื่องหมายรับรอง Earthsafe powered by AATSEA"
      />

      <Fieldset legend="ประเภทคำขอ">
        <div className="flex flex-col gap-3 sm:flex-row">
          <CheckboxField label="สมัครใหม่ (New applicant)" />
          <CheckboxField label="ต่ออายุ (Renewal)" subLabel="ระบุรหัสสมาชิกเดิม" />
        </div>
        <InputField label="รหัสสมาชิกเดิม" placeholder="กรอกเฉพาะกรณีต่ออายุ" />
      </Fieldset>

      <Fieldset legend="ข้อมูลผู้ยื่นคำขอ">
        <GridForm>
          <InputField label="ชื่อผู้ยื่นคำขอ" placeholder="Name of applicant" />
          <InputField label="เลขที่บัตรประจำตัวประชาชน" placeholder="■-■■■■-■■■■■-■■■" />
          <InputField label="เลขที่บัตรประชาชน/หนังสือเดินทาง" placeholder="กรอกเลขที่บัตรหรือพาสปอร์ต" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="ที่อยู่/สำนักงาน">
        <GridForm>
          <InputField label="ที่อยู่/สำนักงาน" placeholder="Office/Permanent address" />
          <InputField label="ตั้งอยู่เลขที่" placeholder="บ้านเลขที่" />
          <InputField label="ตรอก/ซอย" placeholder="ชื่อซอย" />
          <InputField label="ถนน" placeholder="ชื่อถนน" />
          <InputField label="หมู่ที่" placeholder="เลขหมู่" />
          <InputField label="ตำบล/แขวง" placeholder="ตำบล/แขวง" />
          <InputField label="อำเภอ/เขต" placeholder="อำเภอ/เขต" />
          <InputField label="จังหวัด" placeholder="จังหวัด" />
          <InputField label="รหัสไปรษณีย์" placeholder="XXXXX" />
          <InputField label="โทรศัพท์" placeholder="เบอร์สำนักงาน" />
          <InputField label="โทรศัพท์เคลื่อนที่" placeholder="Mobile" />
          <InputField label="อีเมล" placeholder="Email" type="email" />
          <InputField label="ไอดีไลน์" placeholder="Line ID" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="สถานที่ผลิต/ฟาร์ม">
        <GridForm>
          <InputField label="สถานที่ผลิต/ฟาร์ม" placeholder="ที่อยู่ฟาร์มออร์แกนิค" />
          <InputField label="ตรอก/ซอย" placeholder="ชื่อซอย" />
          <InputField label="ถนน" placeholder="ชื่อถนน" />
          <InputField label="หมู่ที่" placeholder="เลขหมู่" />
          <InputField label="ตำบล/แขวง" placeholder="ตำบล/แขวง" />
          <InputField label="อำเภอ/เขต" placeholder="อำเภอ/เขต" />
          <InputField label="จังหวัด" placeholder="จังหวัด" />
          <InputField label="รหัสไปรษณีย์" placeholder="XXXXX" />
          <InputField label="โทรศัพท์" placeholder="เบอร์สำนักงาน" />
          <InputField label="โทรศัพท์เคลื่อนที่" placeholder="Mobile" />
          <InputField label="อีเมล" placeholder="Email" type="email" />
          <InputField label="ไอดีไลน์" placeholder="Line ID" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="ขอบข่ายที่ขอการรับรอง">
        <div className="grid gap-3 sm:grid-cols-2">
          <CheckboxField label="พืช/ผลิตผล" subLabel="ระบุชนิด" />
          <CheckboxField label="สัตว์บก/ผลิตผล" subLabel="ระบุชนิด" />
          <CheckboxField label="สัตว์น้ำ/ผลิตผล" subLabel="ระบุชนิด" />
          <CheckboxField label="EcoVillage, Resort" />
          <CheckboxField label="ปัจจัยการผลิต" subLabel="Agricultural inputs" />
        </div>
        <InputField label="รายละเอียดเพิ่มเติม" placeholder="ระบุชนิดพืช/สัตว์/ผลิตภัณฑ์" textArea />
      </Fieldset>

      <Fieldset legend="เอกสารประกอบการพิจารณา">
        <div className="grid gap-3 sm:grid-cols-2">
          <CheckboxField label="สำเนาบัตรประชาชน/หนังสือเดินทาง" />
          <CheckboxField label="สำเนาใบอนุญาตประกอบกิจการ" />
          <CheckboxField label="แผนผังโรงงานและกระบวนการผลิต" />
          <CheckboxField label="ใบรับรองการวิเคราะห์สารพิษตกค้าง" />
          <CheckboxField label="เอกสารสิทธิ์การใช้ที่ดิน" />
          <CheckboxField label="อื่นๆ" />
        </div>
        <InputField label="รายละเอียดเอกสารอื่นๆ" placeholder="โปรดระบุ" textArea />
      </Fieldset>

      <Fieldset legend="บุคคลที่สามารถติดต่อได้">
        <GridForm>
          <InputField label="ชื่อ" placeholder="Name" />
          <InputField label="ตำแหน่ง" placeholder="Position" />
          <InputField label="โทรศัพท์" placeholder="Telephone" />
          <InputField label="โทรศัพท์เคลื่อนที่" placeholder="Mobile" />
          <InputField label="อีเมล" placeholder="Email" type="email" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="ข้าพเจ้าขอให้คำรับรอง">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <CheckboxField
              key={item}
              label={`ยอมรับเงื่อนไขข้อ ${item}`}
              subLabel="โปรดยืนยันการยอมรับ"
            />
          ))}
        </div>
        <InputField label="ชื่อผู้ยื่นคำขอ" placeholder="ลงชื่อ" />
        <InputField label="วันที่" type="date" />
      </Fieldset>

      <Fieldset legend="ปัญหาและการแก้ไขเบื้องต้น">
        <div className="grid gap-4">
          {[1, 2, 3, 4, 5].map((idx) => (
            <InputField key={idx} label={`ประเด็น (${idx})`} placeholder="ระบุปัญหา/การแก้ไข" textArea />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="สำหรับผู้ตรวจสอบเกษตรอินทรีย์">
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckboxField label="เอกสารครบถ้วน" />
          <CheckboxField label="ต้องการเอกสารเพิ่มเติม" />
        </div>
        <InputField label="เอกสารเพิ่มเติม" placeholder="ผู้ยื่นคำขอจะจัดส่งภายใน 30 วัน" textArea />
        <GridForm>
          <InputField label="ชื่อผู้ตรวจ" placeholder="Organic Inspector" />
          <InputField label="รหัสผู้ตรวจ" placeholder="Organic Inspector Code" />
          <InputField label="วันที่" type="date" />
        </GridForm>
      </Fieldset>
    </div>
  );
}

function CropInspectionForm() {
  return (
    <div className="space-y-8">
      <SectionHeading
        title="หัวข้อที่ 2: การประเมินแหล่งผลิตพืชอินทรีย์"
        description="Organic Crop Inspection Report"
      />

      <Fieldset legend="ข้อมูลทั่วไป">
        <GridForm>
          <InputField label="ชื่อ/ที่อยู่ ผู้ขอการรับรอง" placeholder="Name/Address" textArea />
          <InputField label="ที่อยู่แหล่งผลิต / โทรศัพท์ / e-mail" placeholder="Production site contact" textArea />
          <InputField label="ชื่อผู้ตรวจ" placeholder="Organic inspector/Auditor" />
          <InputField label="วันที่ตรวจ" type="date" />
          <InputField label="ตรวจครั้งล่าสุด" type="date" />
          <InputField label="รหัสรับรองของเกษตรกร" placeholder="Code number" />
          <InputField label="ชื่อผู้ให้ข้อมูล" placeholder="Informative person" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="แผนที่แหล่งผลิต">
        <InputField label="คำอธิบายแผนที่" placeholder="รายละเอียดหรือแนบไฟล์แผนที่" textArea />
      </Fieldset>

      <Fieldset legend="เอกสารรายการที่ตรวจ">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "ใบสมัครเป็นสมาชิก",
            "สำเนาบัตรประชาชน",
            "ใบรับรอง (กรณีต่ออายุ)",
            "ใบคำขอรับการรับรอง",
            "ประวัติฟาร์ม",
            "แผนผังฟาร์ม",
            "บันทึกการใช้ปัจจัยการผลิต",
            "บัญชีชี้ปัจจัยการผลิตและขายผลผลิต",
            "แปลงเกษตรอินทรีย์",
            "สถานที่เก็บผลผลิต/ยุ้งฉาง",
            "สถานที่เก็บวัสดุอุปกรณ์และปัจจัยการผลิต"
          ].map((item) => (
            <CheckboxField key={item} label={item} subLabel="แนบหมายเหตุหากมี" />
          ))}
        </div>
        <InputField label="หมายเหตุ" placeholder="อธิบายเพิ่มเติม" textArea />
      </Fieldset>

      <Fieldset legend="ชนิดและพันธุ์พืชปลูก">
        <GridForm>
          <InputField label="ชนิดพืช" placeholder="Type of crops" />
          <InputField label="พันธุ์" placeholder="Varieties" />
          <InputField label="ที่มาของเมล็ดพันธุ์" placeholder="Source of seeds" />
          <InputField label="หมายเหตุ" placeholder="Remarks" textArea className="sm:col-span-2" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="การจัดการดิน น้ำ และปุ๋ย">
        <div className="space-y-4">
          {[
            "การจัดการดิน",
            "น้ำและแหล่งน้ำ",
            "การจัดการธาตุอาหารพืช",
            "การจัดการปัจจัยการผลิต"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="รายละเอียดการจัดการ" textArea />
          ))}
        </div>
        <p className="text-xs text-slate-500">
          หมายเหตุ: หากต้องการตรวจวิเคราะห์คุณภาพดินและน้ำ ผู้ขอรับรองต้องรับผิดชอบค่าใช้จ่ายเอง
        </p>
      </Fieldset>

      <Fieldset legend="ที่มาของปุ๋ยอินทรีย์">
        <SectionHeading title="การผลิตปุ๋ยในฟาร์ม" />
        <GridForm>
          <InputField label="ปุ๋ยคอก" placeholder="ชนิด/จำนวนสัตว์" />
          <InputField label="ปุ๋ยหมัก" placeholder="รายละเอียด" />
        </GridForm>
        <SectionHeading title="การนำปุ๋ยมาจากนอกฟาร์ม" />
        <GridForm>
          <InputField label="ปุ๋ยคอก" placeholder="มาจาก" />
          <InputField label="ปุ๋ยหมัก" placeholder="มาจาก" />
          <InputField label="ปุ๋ยอินทรีย์ชีวภาพ" placeholder="มาจาก" />
          <InputField label="อื่นๆ" placeholder="ระบุ" />
        </GridForm>
        <InputField label="หมายเหตุ" placeholder="อธิบายเพิ่มเติม" textArea />
      </Fieldset>

      <Fieldset legend="ปัจจัยการผลิตเกษตรอินทรีย์">
        <div className="space-y-3">
          {[
            "เชื้อจุลินทรีย์/สารเร่งปุ๋ยหมัก",
            "สารเร่งการเจริญเติบโต",
            "สารกำจัดแมลง",
            "สารกำจัดโรคพืช",
            "สารกำจัดวัชพืช",
            "การกำจัดศัตรูพืชและสัตว์ในฟาร์ม",
            "อื่น ๆ"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="ระบุการใช้งาน" textArea />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="ระบบนิเวศน์และสภาพแวดล้อมในฟาร์ม">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "พืชอาศัย",
            "วัชพืช",
            "สัตว์เลี้ยงในฟาร์ม",
            "อุณหภูมิ",
            "ความเข้มของแสง",
            "ความชื้นสัมพัทธ์",
            "ทิศทาง/ความแรงลม",
            "การจัดการของเสียและขยะ",
            "แนวกันชน"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="รายละเอียด" textArea />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="ความเสี่ยงจากการปนเปื้อน">
        <div className="space-y-4">
          {[
            "จากน้ำ",
            "จากอากาศ",
            "จากอุปกรณ์เครื่องใช้",
            "อื่น ๆ"
          ].map((item) => (
            <div key={item} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] sm:items-center">
              <span className="text-sm font-medium text-slate-700">{item}</span>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="radio" name={`risk-${item}`} className="h-4 w-4 text-emerald-600" /> มีความเสี่ยง
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="radio" name={`risk-${item}`} className="h-4 w-4 text-emerald-600" /> ไม่มีความเสี่ยง
                </label>
              </div>
              <InputField label="หมายเหตุ" placeholder="ระบุรายละเอียด" textArea className="sm:col-span-1" />
            </div>
          ))}
        </div>
        <InputField label="ประเมินแนวกันชน" placeholder="สรุปการประเมิน" textArea />
      </Fieldset>

      <Fieldset legend="กระบวนการรวบรวมและคัดบรรจุในฟาร์ม">
        <div className="space-y-4">
          {[
            "สถานที่รวบรวมผลผลิต",
            "กระบวนการรวบรวมผลผลิต",
            "สถานที่คัดบรรจุ",
            "กระบวนการคัดบรรจุ",
            "น้ำและสารที่ใช้ทำความสะอาด",
            "มาตรการป้องกันความเสี่ยง",
            "ชนิดของภาชนะและบรรจุภัณฑ์"
          ].map((item) => (
            <AssessmentRow key={item} label={item} />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="กระบวนการแปรรูปในฟาร์ม">
        <div className="space-y-4">
          {[
            "สถานที่แปรรูป",
            "กระบวนการแปรรูปผลผลิต"
          ].map((item) => (
            <AssessmentRow key={item} label={item} />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="การจัดการผลผลิตและการขายออกจากฟาร์ม">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "แปลงที่ (ไร่)",
                  "ชนิดผลผลิต",
                  "ปริมาณผลผลิตปีที่แล้ว (กก.)",
                  "หมายเหตุ"
                ].map((header) => (
                  <th key={header} className="px-4 py-2 text-left font-semibold text-slate-700">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[1, 2, 3].map((row) => (
                <tr key={row}>
                  {["พื้นที่", "ชนิด", "ปริมาณ", "หมายเหตุ"].map((placeholder, idx) => (
                    <td key={idx} className="px-4 py-2">
                      <input
                        type="text"
                        placeholder={placeholder}
                        className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GridForm>
          <InputField label="รายได้จากการขายผลผลิตอินทรีย์ปีล่าสุด" placeholder="THB" />
          <InputField label="เอกสารการขายผลผลิตปีล่าสุด" placeholder="หมายเหตุ" textArea />
        </GridForm>
        <div className="grid gap-3 sm:grid-cols-2">
          <CheckboxField label="ขายส่ง" subLabel="Wholesale" />
          <CheckboxField label="บรรจุถุงขายเองและมียี่ห้อ" />
        </div>
        <InputField label="ระบุผู้ซื้อและยี่ห้อ" placeholder="รายละเอียดช่องทางการขาย" textArea />
      </Fieldset>

      <Fieldset legend="ข้อเสนอแนะและเงื่อนไข">
        <InputField label="ข้อเสนอแนะและความคิดเห็นของผู้ตรวจ" placeholder="Recommendations for Farm" textArea />
        <InputField label="เงื่อนไขสำหรับการรับรอง" placeholder="Conditions for Certification" textArea />
        <InputField label="ภารกิจติดตามก่อนการรับรอง" placeholder="Follow-up activities" textArea />
      </Fieldset>

      <Fieldset legend="การยืนยันข้อมูลและสรุปผล">
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="ลายเซ็นเกษตรกร" placeholder="Signature" />
          <InputField label="วันที่" type="date" />
        </div>
        <InputField label="สรุปผลการประเมิน" placeholder="Overall investigation" textArea />
        <InputField label="ข้อเสนอแนะสำหรับการตรวจครั้งต่อไป" placeholder="Future recommendations" textArea />
      </Fieldset>
    </div>
  );
}

function AssessmentRow({ label }: { label: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))] sm:items-center">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="radio" name={`assessment-${label}`} className="h-4 w-4 text-emerald-600" /> ใช้ได้
      </label>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="radio" name={`assessment-${label}`} className="h-4 w-4 text-emerald-600" /> ต้องปรับปรุง
      </label>
      <InputField label="หมายเหตุ" placeholder="อธิบายเพิ่มเติม" textArea className="sm:col-span-3" />
    </div>
  );
}

function AnimalInspectionForm() {
  return (
    <div className="space-y-8">
      <SectionHeading
        title="หัวข้อที่ 3: การประเมินแหล่งผลิตปศุสัตว์อินทรีย์"
        description="Organic Animals Inspection Report"
      />

      <Fieldset legend="ข้อมูลทั่วไป">
        <GridForm>
          <InputField label="ชื่อ/ที่อยู่ ผู้ขอการรับรอง" placeholder="Name/Address" textArea />
          <InputField label="ที่อยู่แหล่งผลิต / โทรศัพท์ / e-mail" placeholder="Production site contact" textArea />
          <InputField label="ชื่อผู้ตรวจสอบ" placeholder="Organic inspectors/Auditors" />
          <InputField label="วันที่ตรวจ" type="date" />
          <InputField label="ตรวจครั้งล่าสุด" type="date" />
          <InputField label="รหัสรับรองของเกษตรกร" placeholder="Code number" />
          <InputField label="ชื่อผู้ให้ข้อมูล" placeholder="Informative person" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="แผนที่แหล่งผลิต">
        <InputField label="คำอธิบายแผนที่" placeholder="รายละเอียดหรือแนบไฟล์แผนที่" textArea />
      </Fieldset>

      <Fieldset legend="เอกสารรายการที่ตรวจ">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "ใบสมัครเป็นสมาชิก",
            "สำเนาบัตรประชาชน",
            "ใบรับรอง (กรณีต่ออายุ)",
            "ใบคำขอรับการรับรอง",
            "ประวัติฟาร์ม",
            "แผนผังฟาร์ม",
            "บันทึกการใช้ปัจจัยการผลิต",
            "บัญชีปัจจัยการผลิตและขายผลผลิต",
            "ฟาร์มปศุสัตว์อินทรีย์",
            "สถานที่เก็บผลผลิต/ยุ้งฉาง",
            "สถานที่เก็บวัสดุอุปกรณ์และปัจจัยการผลิต"
          ].map((item) => (
            <CheckboxField key={item} label={item} subLabel="แนบหมายเหตุหากมี" />
          ))}
        </div>
        <InputField label="หมายเหตุ" placeholder="อธิบายเพิ่มเติม" textArea />
      </Fieldset>

      <Fieldset legend="ชนิดและพันธุ์พืชอาหารสัตว์ปลูก">
        <GridForm>
          <InputField label="ชนิดพืช" placeholder="Type of crops" />
          <InputField label="พันธุ์" placeholder="Varieties" />
          <InputField label="ที่มาของเมล็ดพันธุ์" placeholder="Source of seeds" />
          <InputField label="หมายเหตุ" placeholder="Remarks" textArea className="sm:col-span-2" />
        </GridForm>
      </Fieldset>

      <Fieldset legend="การจัดการดิน น้ำ และปุ๋ยในการผลิตอาหารสัตว์">
        <div className="space-y-4">
          {[
            "การจัดการดิน",
            "น้ำและแหล่งน้ำ",
            "การจัดการธาตุอาหารพืช",
            "การจัดการปัจจัยการผลิต"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="รายละเอียดการจัดการ" textArea />
          ))}
        </div>
        <p className="text-xs text-slate-500">
          หมายเหตุ: หากต้องการตรวจวิเคราะห์คุณภาพดินและน้ำ ผู้ขอรับรองต้องรับผิดชอบค่าใช้จ่ายเอง
        </p>
      </Fieldset>

      <Fieldset legend="ที่มาของปุ๋ยอินทรีย์ในการผลิตอาหารสัตว์">
        <SectionHeading title="การผลิตปุ๋ยในฟาร์ม" />
        <GridForm>
          <InputField label="ปุ๋ยคอก" placeholder="ชนิด/จำนวนสัตว์" />
          <InputField label="ปุ๋ยหมัก" placeholder="รายละเอียด" />
        </GridForm>
        <SectionHeading title="การนำปุ๋ยมาจากนอกฟาร์ม" />
        <GridForm>
          <InputField label="ปุ๋ยคอก" placeholder="มาจาก" />
          <InputField label="ปุ๋ยหมัก" placeholder="มาจาก" />
          <InputField label="ปุ๋ยอินทรีย์ชีวภาพ" placeholder="มาจาก" />
          <InputField label="อื่นๆ" placeholder="ระบุ" />
        </GridForm>
        <InputField label="หมายเหตุ" placeholder="อธิบายเพิ่มเติม" textArea />
      </Fieldset>

      <Fieldset legend="ปัจจัยการผลิตปศุสัตว์อินทรีย์">
        <div className="space-y-3">
          {[
            "อาหารสัตว์",
            "สารควบคุมการเจริญเติบโต",
            "สารกำจัดแมลง",
            "สารสร้างภูมิคุ้มกันโรค",
            "การกำจัดศัตรูพืชและสัตว์ในฟาร์ม",
            "อื่น ๆ"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="ระบุการใช้งาน" textArea />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="ระบบนิเวศน์และสภาพแวดล้อมในฟาร์ม">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "พืชอาศัย",
            "วัชพืช",
            "สัตว์เลี้ยงในฟาร์ม",
            "อุณหภูมิ",
            "ความเข้มของแสง",
            "ความชื้นสัมพัทธ์",
            "ทิศทาง/ความแรงลม",
            "การจัดการของเสียและขยะ",
            "แนวกันชน"
          ].map((item) => (
            <InputField key={item} label={item} placeholder="รายละเอียด" textArea />
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="ความเสี่ยงจากการปนเปื้อน">
        <div className="space-y-4">
          {[
            "จากน้ำ",
            "จากอากาศ",
            "จากอุปกรณ์เครื่องใช้",
            "อื่น ๆ"
          ].map((item) => (
            <div key={item} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] sm:items-center">
              <span className="text-sm font-medium text-slate-700">{item}</span>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="radio" name={`animal-risk-${item}`} className="h-4 w-4 text-emerald-600" /> มีความเสี่ยง
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="radio" name={`animal-risk-${item}`} className="h-4 w-4 text-emerald-600" /> ไม่มีความเสี่ยง
                </label>
              </div>
              <InputField label="หมายเหตุ" placeholder="ระบุรายละเอียด" textArea className="sm:col-span-1" />
            </div>
          ))}
        </div>
        <InputField label="ประเมินแนวกันชน" placeholder="สรุปการประเมิน" textArea />
      </Fieldset>
    </div>
  );
}
