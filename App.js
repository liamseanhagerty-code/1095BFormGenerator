// src/App.js
import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';

function App() {
  const [ssn, setSsn] = useState('');
  const [pdfUrl, setPdfUrl] = useState(null);
  const [fieldData, setFieldData] = useState(null);

  const generatePdf = async () => {
    if (!ssn) {
      alert('Please enter a test SSN or TID.');
      return;
    }

    // Simplified test data with single characters (0-9, looping)
    const testData = {
      responsibleFirstName: '0',
      responsibleMiddleName: '0',
      responsibleLastName: '0',
      responsibleSsn: '1',
      responsibleDob: '2',
      responsibleStreet: '3',
      responsibleCity: '4',
      responsibleState: '5',
      responsibleZip: '6',
      originCode: '7',
      reserved: '8',
      employerName: '9',
      employerEin: '0',
      employerStreet: '1',
      employerCity: '2',
      employerState: '3',
      employerZip: '4',
      issuerName: '5',
      issuerEin: '6',
      issuerPhone: '7',
      issuerStreet: '8',
      issuerCity: '9',
      issuerState: '0',
      issuerZip: '1',
      covered1FirstName: '2',
      covered1MiddleName: '2',
      covered1LastName: '2',
      covered1Ssn: '3',
      covered1Dob: '4',
      coveredAllMonths: true,
      coveredJan: true,
      coveredFeb: true,
      coveredMar: true,
      coveredApr: true,
      coveredMay: true,
      coveredJun: true,
      coveredJul: true,
      coveredAug: true,
      coveredSep: true,
      coveredOct: true,
      coveredNov: true,
      coveredDec: true,
    };

    // Fetch the PDF template from the public folder
    const formUrl = '/f1095b-2024.pdf';
    const formPdfBytes = await fetch(formUrl).then(res => res.arrayBuffer());

    // Load the PDF
    const pdfDoc = await PDFDocument.load(formPdfBytes);

    // Get the form
    const form = pdfDoc.getForm();

    // Log all field names and properties for debugging
    const fields = form.getFields();
    fields.forEach(field => {
      console.log(`Field Name: ${field.getName()}, Type: ${field.constructor.name}, Max Length: ${field.getMaxLength || 'N/A'}`);
    });

    // Fill fields based on actual field names
    // Part I
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].Line1[0].f1_01[0]').setText(testData.responsibleFirstName);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].Line1[0].f1_02[0]').setText(testData.responsibleMiddleName);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].Line1[0].f1_03[0]').setText(testData.responsibleLastName);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_04[0]').setText(testData.responsibleSsn);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_05[0]').setText(testData.responsibleDob);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_06[0]').setText(testData.responsibleStreet);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_07[0]').setText(testData.responsibleCity);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_08[0]').setText(testData.responsibleState);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_09[0]').setText(testData.responsibleZip);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_10[0]').setText(testData.originCode);
    form.getTextField('topmostSubform[0].Page1[0].Part1Contents[0].f1_11[0]').setText(testData.reserved); // Looping back
    

    // Part II
    form.getTextField('topmostSubform[0].Page1[0].f1_12[0]').setText(testData.employerName);
    form.getTextField('topmostSubform[0].Page1[0].f1_13[0]').setText(testData.employerEin.charAt(0));
    form.getTextField('topmostSubform[0].Page1[0].f1_14[0]').setText(testData.employerStreet);
    form.getTextField('topmostSubform[0].Page1[0].f1_15[0]').setText(testData.employerCity);
    form.getTextField('topmostSubform[0].Page1[0].f1_16[0]').setText(testData.employerState);
    form.getTextField('topmostSubform[0].Page1[0].f1_17[0]').setText(testData.employerZip);
    
    // Part III
    form.getTextField('topmostSubform[0].Page1[0].f1_18[0]').setText(testData.issuerName);
    form.getTextField('topmostSubform[0].Page1[0].f1_19[0]').setText(testData.issuerEin);
    form.getTextField('topmostSubform[0].Page1[0].f1_20[0]').setText(testData.issuerPhone);
    form.getTextField('topmostSubform[0].Page1[0].f1_21[0]').setText(testData.issuerStreet);
    form.getTextField('topmostSubform[0].Page1[0].f1_22[0]').setText(testData.issuerCity);
    form.getTextField('topmostSubform[0].Page1[0].f1_23[0]').setText(testData.issuerState);
    form.getTextField('topmostSubform[0].Page1[0].f1_24[0]').setText(testData.issuerZip);
    
    // Part IV - First covered individual (Row23)
    form.getTextField('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].f1_25[0]').setText(testData.covered1FirstName);
    form.getTextField('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].f1_26[0]').setText(testData.covered1MiddleName);
    form.getTextField('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].f1_27[0]').setText(testData.covered1LastName);
    form.getTextField('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].f1_28[0]').setText(testData.covered1Ssn);
    form.getTextField('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].f1_29[0]').setText(testData.covered1Dob);
    if (testData.coveredAllMonths) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_01[0]').check();
    if (testData.coveredJan) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_02[0]').check();
    if (testData.coveredFeb) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_03[0]').check();
    if (testData.coveredMar) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_04[0]').check();
    if (testData.coveredApr) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_05[0]').check();
    if (testData.coveredMay) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_06[0]').check();
    if (testData.coveredJun) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_07[0]').check();
    if (testData.coveredJul) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_08[0]').check();
    if (testData.coveredAug) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_09[0]').check();
    if (testData.coveredSep) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_10[0]').check();
    if (testData.coveredOct) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_11[0]').check();
    if (testData.coveredNov) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_12[0]').check();
    if (testData.coveredDec) form.getCheckBox('topmostSubform[0].Page1[0].Table1_Part4[0].Row23[0].c1_13[0]').check();

    // Save the PDF
    const pdfBytes = await pdfDoc.save();

    // Create blob and URL
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    setPdfUrl(url);

    // Set field data for display
    setFieldData(testData);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>IRS Form 1095-B Generator (Proof-of-Concept)</h1>
      <p>This is a test tool. It uses predetermined data and does not contact the IRS or save any input.</p>
      <label>
        Enter Test SSN or TID:
        <input
          type="text"
          value={ssn}
          onChange={(e) => setSsn(e.target.value)}
          placeholder="e.g., 000-00-0000"
        />
      </label>
      <button onClick={generatePdf}>Generate PDF</button>

      {pdfUrl && (
        <div>
          <h2>Generated PDF</h2>
          <a href={pdfUrl} download="form-1095-b-filled.pdf">Download PDF</a>
          <iframe src={pdfUrl} width="100%" height="500px" title="Filled PDF" />
        </div>
      )}

      {fieldData && (
        <div>
          <h2>Filled Fields</h2>
          <ul>
            <li>Name of responsible individual: {fieldData.responsibleName}</li>
            <li>Social security number (SSN) or other TIN: {fieldData.responsibleSsn}</li>
            <li>Date of birth: {fieldData.responsibleDob}</li>
            <li>Street address: {fieldData.responsibleStreet}</li>
            <li>City or town: {fieldData.responsibleCity}</li>
            <li>State or province: {fieldData.responsibleState}</li>
            <li>Country and ZIP: {fieldData.responsibleZip}</li>
            <li>Origin of the Health Coverage: {fieldData.originCode}</li>
            <li>Employer name: {fieldData.employerName}</li>
            <li>Employer identification number (EIN): {fieldData.employerEin}</li>
            <li>Employer street address: {fieldData.employerStreet}</li>
            <li>Employer city or town: {fieldData.employerCity}</li>
            <li>Employer state or province: {fieldData.employerState}</li>
            <li>Employer country and ZIP: {fieldData.employerZip}</li>
            <li>Issuer or other coverage provider name: {fieldData.issuerName}</li>
            <li>Issuer EIN: {fieldData.issuerEin}</li>
            <li>Contact telephone number: {fieldData.issuerPhone}</li>
            <li>Issuer street address: {fieldData.issuerStreet}</li>
            <li>Issuer city or town: {fieldData.issuerCity}</li>
            <li>Issuer state or province: {fieldData.issuerState}</li>
            <li>Issuer country and ZIP: {fieldData.issuerZip}</li>
            <li>Covered individual 1 - Name: {fieldData.covered1Name}</li>
            <li>Covered individual 1 - SSN: {fieldData.covered1Ssn}</li>
            <li>Covered individual 1 - DOB: {fieldData.covered1Dob}</li>
            <li>Covered all 12 months: {fieldData.coveredAllMonths ? 'Yes' : 'No'}</li>
            <li>January: {fieldData.coveredJan ? 'Yes' : 'No'}</li>
            <li>February: {fieldData.coveredFeb ? 'Yes' : 'No'}</li>
            <li>March: {fieldData.coveredMar ? 'Yes' : 'No'}</li>
            <li>April: {fieldData.coveredApr ? 'Yes' : 'No'}</li>
            <li>May: {fieldData.coveredMay ? 'Yes' : 'No'}</li>
            <li>June: {fieldData.coveredJun ? 'Yes' : 'No'}</li>
            <li>July: {fieldData.coveredJul ? 'Yes' : 'No'}</li>
            <li>August: {fieldData.coveredAug ? 'Yes' : 'No'}</li>
            <li>September: {fieldData.coveredSep ? 'Yes' : 'No'}</li>
            <li>October: {fieldData.coveredOct ? 'Yes' : 'No'}</li>
            <li>November: {fieldData.coveredNov ? 'Yes' : 'No'}</li>
            <li>December: {fieldData.coveredDec ? 'Yes' : 'No'}</li>
          </ul>
        </div>
      )}
    </div>
  );
}
export default App;