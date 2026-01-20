import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  MenuItem,
  Button,
  CircularProgress,
  LinearProgress,
  InputAdornment,
  Fade,
  Rating,
  Grid,
  Grow,
  Zoom,
  Avatar
} from "@mui/material";

// ==================== الأيقونات ====================
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BadgeIcon from '@mui/icons-material/Badge';
import SchoolIcon from '@mui/icons-material/School';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GroupsIcon from '@mui/icons-material/Groups';
import MovieIcon from '@mui/icons-material/Movie';
import CodeIcon from '@mui/icons-material/Code';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedIcon from '@mui/icons-material/Verified';
import HomeIcon from '@mui/icons-material/Home';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import EditIcon from '@mui/icons-material/Edit';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import HandymanIcon from '@mui/icons-material/Handyman'; 
import CameraAltIcon from '@mui/icons-material/CameraAlt'; 
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'; 
import EventAvailableIcon from '@mui/icons-material/EventAvailable'; 
import Diversity3Icon from '@mui/icons-material/Diversity3'; 
import LightbulbCircleIcon from '@mui/icons-material/LightbulbCircle';
import ForumIcon from '@mui/icons-material/Forum'; 
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts'; 
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'; 
import DesignServicesIcon from '@mui/icons-material/DesignServices'; 
import TableViewIcon from '@mui/icons-material/TableView';
import StarIcon from '@mui/icons-material/Star'; 
import StarBorderIcon from '@mui/icons-material/StarBorder'; 
import WebIcon from '@mui/icons-material/Web';
import AssessmentIcon from '@mui/icons-material/Assessment';

// ==================== الستايل ====================
const GlobalStyles = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
      
      * { box-sizing: border-box; }
      
      body, html {
        font-family: 'Cairo', sans-serif;
        margin: 0; padding: 0;
        width: 100%; min-height: 100%;
        background-color: #0f0c29;
        overflow-x: hidden;
        direction: rtl; 
        text-align: right;
      }

      #root {
        width: 100%; min-height: 100vh;
        display: flex; justify-content: center; align-items: center;
      }

      @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      .shine-text {
        background: linear-gradient(to left, #ffffff 20%, #e1bee7 50%, #ffffff 80%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: shimmer 4s infinite linear;
        background-size: 200% auto;
        font-weight: 800;
        filter: drop-shadow(0 0 1px rgba(255,255,255,0.3));
      }

      @keyframes shimmer {
        0% { background-position: 200% center; }
        100% { background-position: -200% center; }
      }

      .MuiSelect-icon {
        right: auto !important;
        left: 10px !important;
        color: #7b1fa2;
      }

      .star-pop { transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      .star-pop:hover { transform: scale(1.3); filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.6)); }

      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: #1a0b2e; }
      ::-webkit-scrollbar-thumb { background: #7b1fa2; border-radius: 10px; }
    `}
  </style>
);

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzqE4XhnaMlC6toKevCNNFF8b202wuNnc_s5b7l3y9I4YVHqvnu8zV2_1oj2QgrvnTL4w/exec"; 

const ratingLabels = { 1: 'مبتدئ', 2: 'مقبول', 3: 'جيد', 4: 'متقدم', 5: 'خبير/محترف' };

export default function ApplicationForm() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [touched, setTouched] = useState({});
  const [fileName, setFileName] = useState("");
  const [fileData, setFileData] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hoverForms, setHoverForms] = useState(-1);
  const [hoverReports, setHoverReports] = useState(-1);

  // ==================== المعالجة ====================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
         alert("حجم الملف كبير جداً! الحد الأقصى 5 ميجا");
         return;
      }
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target.result;
        setFileData({
            name: file.name,
            type: file.type,
            data: result.split(',')[1]
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    
    let errorMsg = null;
    if (name === "fullName" && (!value || value.trim().split(" ").length < 3)) errorMsg = "الاسم الثلاثي مطلوب";
    if (name === "studentId" && (!value || !/^\d{9}$/.test(value))) errorMsg = "الرقم الجامعي يجب أن يكون 9 أرقام";
    if (name === "nationalId" && (!value || !/^\d{10}$/.test(value))) errorMsg = "رقم الهوية يجب أن يكون 10 أرقام";
    if (name === "phone" && (!value || !/^\d{10}$/.test(value))) errorMsg = "رقم الجوال يجب أن يكون 10 أرقام";
    if (name === "email" && (!value || !/^\S+@\S+\.\S+$/.test(value))) errorMsg = "البريد الإلكتروني غير صحيح";
    
    // التحقق من الحقول الإجبارية
    if (!value && (name === "college" || name === "major" || name === "level" || name === "customCollege")) {
        errorMsg = "هذا الحقل مطلوب";
    }
    
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!form.fullName || form.fullName.trim().split(" ").length < 3) newErrors.fullName = "الاسم الثلاثي مطلوب";
    if (!form.studentId || !/^\d{9}$/.test(form.studentId)) newErrors.studentId = "الرقم الجامعي يجب أن يكون 9 أرقام";
    if (!form.nationalId || !/^\d{10}$/.test(form.nationalId)) newErrors.nationalId = "رقم الهوية يجب أن يكون 10 أرقام";
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "البريد غير صحيح";
    if (!form.college) newErrors.college = "مطلوب";
    
    if (form.college === "أخرى" && !form.customCollege) newErrors.customCollege = "يرجى كتابة اسم الكلية";
    
    if (!form.major) newErrors.major = "مطلوب";
    if (!form.level) newErrors.level = "مطلوب";
    if (!form.phone || !/^\d{10}$/.test(form.phone)) newErrors.phone = "رقم الجوال يجب أن يكون 10 أرقام";
    return newErrors;
  };

  const handleNext = () => {
    const step1Errors = validateStep1();
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      setTouched(Object.keys(step1Errors).reduce((acc, key) => ({...acc, [key]: true}), {}));
      return;
    }
    setErrors({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.applyTo) { alert("اختر اللجنة أولاً"); return; }
    setLoading(true);
    const submissionData = { ...form };
    if (fileData) submissionData.file = fileData;

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(submissionData)
      });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitted(true);
    }
    setLoading(false);
  };

  // ==================== البيانات ====================
  const committeesList = [
    { id: "HR", title: "لجنة الموارد البشرية", icon: <GroupsIcon sx={{ fontSize: 30 }} />, desc: "مسؤولون عن إدارة تجربة الأعضاء، توثيق الساعات، إعداد النماذج والتقارير، والواجهة الرقمية للنادي." },
    { id: "MEDIA", title: "اللجنة الإعلامية", icon: <MovieIcon sx={{ fontSize: 30 }} />, desc: "قيادة المشهد الإعلامي للنادي عبر التغطيات، التصوير، التصميم، والمونتاج، لإبراز هوية النادي." },
    { id: "BUILDATHON", title: "بيلداثون", icon: <CodeIcon sx={{ fontSize: 30 }} />, desc: "فرصة للانضمام إلى فريق عمل هاكثون Buildathon والمشاركة في تنظيم تجربة ريادية رائدة تصنع الأثر وتدعم ابتكار المشاريع الواعدة." },
    { id: "ROWAD", title: "مبادرة رواد", icon: <EmojiObjectsIcon sx={{ fontSize: 30 }} />, desc: "روّاد مبادرة تسعى إلى دعم الطموح الريادي وتطوير المهارات، وتهيئة بيئة محفزة لصناعة الأفكار والقيادات." },
  ];

  // قائمة الكليات الكاملة (بدون السنة المشتركة/التحضيري)
  const colleges = [
    "كلية إدارة الأعمال",
    "كلية علوم الحاسب والمعلومات",
    "كلية الهندسة",
    "كلية العلوم",
    "كلية العمارة والتخطيط",
    "كلية علوم الأغذية والزراعة",
    "كلية الحقوق والعلوم السياسية",
    "كلية اللغات وعلومها",
    "كلية السياحة والآثار",
    "كلية التربية",
    "كلية العلوم الإنسانية والاجتماعية",
    "كلية الفنون",
    "كلية علوم الرياضة والنشاط البدني",
    "كلية الأمير سلطان بن عبدالعزيز للخدمات الطبية الطارئة",
    "كلية الطب",
    "كلية طب الأسنان",
    "كلية الصيدلة",
    "كلية العلوم الطبية التطبيقية",
    "كلية التمريض",
    "كلية الدراسات التطبيقية",
    "أخرى"
  ];

  const majorsByCollege = { "كلية إدارة الأعمال": ["تحضيري", "إعداد عام", "المالية", "المحاسبة", "نظم المعلومات الإدارية", "الاقتصاد", "الإدارة", "التسويق"] };
  const levels = Array.from({ length: 14 }, (_, i) => `المستوى ${i + 1}`);

  // ==================== ستايلات الحقول ====================
  const techInputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "16px", backgroundColor: "rgba(255, 255, 255, 0.8)", transition: "0.3s",
      backdropFilter: "blur(12px)", position: "relative",
      "& fieldset": { borderColor: "rgba(123, 31, 162, 0.2)", textAlign: "right", paddingRight: "10px" },
      "&:hover": { backgroundColor: "#fff", "& fieldset": { borderColor: "#ab47bc" } },
      "&.Mui-focused": { backgroundColor: "#fff", "& fieldset": { borderColor: "#7b1fa2", borderWidth: "2px" } },
      "& input": { textAlign: "right", paddingRight: "50px !important", fontFamily: "Cairo" },
      "& textarea": { textAlign: "right", paddingRight: "50px !important", fontFamily: "Cairo" },
      "& .MuiSelect-select": { textAlign: "right", paddingRight: "50px !important", fontFamily: "Cairo" },
      "& .MuiInputAdornment-positionStart": { position: "absolute", right: "12px", top: "28px", transform: "translateY(-50%)", zIndex: 2, margin: "0 !important" }
    },
    "& .MuiInputLabel-root": { 
        fontFamily: "Cairo", color: "#666", left: "auto", right: 45, transformOrigin: "top right", backgroundColor: "transparent",
        "&.Mui-focused": { color: "#7b1fa2", fontWeight: "bold" },
        "&.MuiInputLabel-shrink": { transform: "translate(0px, -9px) scale(0.75)", right: 18 }
    },
    "& legend": { textAlign: "right", marginRight: "28px", "& span": { paddingLeft: "8px", paddingRight: "8px" } }
  };

  const menuPropsSx = {
    PaperProps: {
      sx: {
        borderRadius: "16px", backgroundColor: "rgba(255, 255, 255, 0.98)", backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)", mt: 1, maxHeight: 300,
        "& .MuiMenuItem-root": { fontFamily: "Cairo", fontWeight: 600, mx: 1, my: 0.5, borderRadius: "8px", justifyContent: "flex-start", direction: "rtl", "&:hover": { bgcolor: "rgba(123, 31, 162, 0.1)", color: "#7b1fa2" }, "&.Mui-selected": { bgcolor: "rgba(123, 31, 162, 0.2)" } }
      }
    }
  };

  const StyledIcon = ({ Icon }) => (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: "34px", height: "34px", borderRadius: "10px", background: "linear-gradient(135deg, #f3e5f5, #e1bee7)", boxShadow: "0 2px 8px rgba(123, 31, 162, 0.15)", border: "1px solid rgba(255, 255, 255, 0.5)" }}>
        <Icon sx={{ color: "#7b1fa2", fontSize: "1.2rem" }} />
    </Box>
  );

  return (
    <>
      <GlobalStyles />
      <Box sx={{ width: "100%", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(-45deg, #120427, #2c003e, #4a148c, #130f40)", backgroundSize: "400% 400%", animation: "gradientBG 15s ease infinite", p: { xs: 2, md: 5 }, position: "relative", boxSizing: "border-box" }}>
        <Box sx={{ position: "absolute", top: "10%", left: "10%", width: "300px", height: "300px", background: "rgba(123, 31, 162, 0.3)", borderRadius: "50%", filter: "blur(80px)", zIndex: 0 }} />
        <Box sx={{ position: "absolute", bottom: "10%", right: "10%", width: "250px", height: "250px", background: "rgba(74, 20, 140, 0.4)", borderRadius: "50%", filter: "blur(80px)", zIndex: 0 }} />

        <Card elevation={0} sx={{ width: "100%", maxWidth: "900px", mx: "auto", borderRadius: "32px", background: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(25px)", border: "1px solid rgba(255, 255, 255, 0.5)", boxShadow: "0 0 40px rgba(123, 31, 162, 0.2)", position: "relative", overflow: "hidden", zIndex: 1 }}>
          {!submitted && <LinearProgress variant="determinate" value={step === 1 ? 50 : 100} sx={{ height: 6, bgcolor: "rgba(123, 31, 162, 0.1)", "& .MuiLinearProgress-bar": { background: "linear-gradient(270deg, #e040fb, #7b1fa2)" } }} />}

          <CardContent sx={{ p: { xs: 3, md: 6 } }}>
            {submitted ? (
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" py={5}>
                    <Box sx={{ width: 120, height: 120, borderRadius: "50%", bgcolor: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
                        <VerifiedIcon sx={{ fontSize: 80, color: "#2e7d32" }} />
                    </Box>
                    <Typography variant="h4" fontWeight="800" sx={{ fontFamily: "Cairo", color: "#2e7d32", mb: 2, textAlign: "center" }}>تم استلام طلبك بنجاح!</Typography>
                    <Typography variant="h6" sx={{ fontFamily: "Cairo", color: "#555", mb: 4, textAlign: "center" }}>شكراً لاهتمامك. سنقوم بمراجعة طلبك والتواصل معك قريباً.</Typography>
                    <Button variant="outlined" onClick={() => { setSubmitted(false); setStep(1); }} sx={{ borderRadius: "20px", fontFamily: "Cairo", fontWeight: "bold", borderColor: "#7b1fa2", color: "#7b1fa2", px: 4, py: 1.5, borderWidth: "2px" }}>العودة للصفحة الرئيسية</Button>
                </Box>
            ) : (
                <>
                    <Box mb={5} textAlign="center" mt={2}>
                        <Typography variant="h3" className="shine-text" sx={{ fontFamily: "Cairo", mb: 1, letterSpacing: "-0.5px" }}>{step === 1 ? "بوابة الانضمام" : "اختر مسارك"}</Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ fontFamily: "Cairo", opacity: 0.8 }}>{step === 1 ? "خطوتك الأولى نحو الإبداع والتميز" : "حدد اللجنة التي تناسب شغفك"}</Typography>
                    </Box>

                    {step === 1 && (
                    <Fade in={true} timeout={600}>
                        <Box display="grid" gap={3}>
                        <TextField 
                            fullWidth name="fullName" label="الاسم الثلاثي" placeholder="صالح محمد السالم" 
                            value={form.fullName || ""} onChange={handleChange} onBlur={handleBlur} error={!!errors.fullName} helperText={errors.fullName} required sx={techInputSx} 
                            InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={PersonIcon} /></InputAdornment> }} 
                        />
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                            <TextField 
                                fullWidth name="studentId" label="الرقم الجامعي" placeholder="44120xxxx" type="number" 
                                value={form.studentId || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.studentId} helperText={errors.studentId} 
                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={BadgeIcon} /></InputAdornment> }} 
                            />
                            <TextField 
                                fullWidth name="nationalId" label="رقم الهوية الوطنية" placeholder="10xxxxxxxx" type="number" 
                                value={form.nationalId || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.nationalId} helperText={errors.nationalId} 
                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={BadgeIcon} /></InputAdornment> }} 
                            />
                        </Box>
                        <TextField 
                            fullWidth name="email" label="البريد الإلكتروني" placeholder="example@gmail.com" 
                            value={form.email || ""} onChange={handleChange} onBlur={handleBlur} error={!!errors.email} helperText={errors.email} required sx={techInputSx} 
                            InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={EmailIcon} /></InputAdornment> }} 
                        />
                        
                        {/* === الكلية والتخصص (القائمة الكاملة + أخرى) === */}
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                            <TextField fullWidth select name="college" label="الكلية" value={form.college || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.college} helperText={errors.college} SelectProps={{ MenuProps: menuPropsSx }} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={SchoolIcon} /></InputAdornment> }}>
                                {colleges.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                            </TextField>
                            
                            {form.college !== "أخرى" && (
                                majorsByCollege[form.college] ? (
                                    <TextField fullWidth select name="major" label="التخصص" value={form.major || ""} onChange={handleChange} onBlur={handleBlur} required disabled={!form.college} sx={techInputSx} error={!!errors.major} helperText={errors.major} SelectProps={{ MenuProps: menuPropsSx }}>
                                        {majorsByCollege[form.college]?.map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
                                    </TextField>
                                ) : (
                                    <TextField fullWidth name="major" label="التخصص" placeholder="اكتب تخصصك..." value={form.major || ""} onChange={handleChange} onBlur={handleBlur} required disabled={!form.college} sx={techInputSx} error={!!errors.major} helperText={errors.major} />
                                )
                            )}

                            {form.college === "أخرى" && (
                                <TextField fullWidth name="major" label="التخصص" placeholder="اكتب تخصصك..." value={form.major || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.major} helperText={errors.major} />
                            )}
                        </Box>

                        {form.college === "أخرى" && (
                            <TextField 
                                fullWidth name="customCollege" label="اكتب اسم الكلية" placeholder="..." 
                                value={form.customCollege || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.customCollege} helperText={errors.customCollege} 
                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={SchoolIcon} /></InputAdornment> }} 
                            />
                        )}

                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                            <TextField fullWidth select name="level" label="المستوى الدراسي" value={form.level || ""} onChange={handleChange} onBlur={handleBlur} required sx={techInputSx} error={!!errors.level} helperText={errors.level} SelectProps={{ MenuProps: menuPropsSx }}>{levels.map((l) => <MenuItem key={l} value={l}>{l}</MenuItem>)}</TextField>
                            <TextField 
                                fullWidth name="phone" label="رقم الجوال" placeholder="05xxxxxxxx"
                                value={form.phone || ""} onChange={handleChange} onBlur={handleBlur} error={!!errors.phone} helperText={errors.phone} required sx={techInputSx} 
                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={PhoneIcon} /></InputAdornment> }} 
                            />
                        </Box>
                        <TextField fullWidth name="linkedin" label="رابط LinkedIn (اختياري)" value={form.linkedin || ""} onChange={handleChange} sx={techInputSx} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={LinkedInIcon} /></InputAdornment> }} />
                        <Box mt={2}>
                            <Button type="button" variant="contained" fullWidth size="large" onClick={handleNext} sx={{ py: 2, borderRadius: "16px", background: "linear-gradient(135deg, #7b1fa2, #4a148c)", fontFamily: "Cairo", fontWeight: "bold", fontSize: "1.1rem", boxShadow: "0 8px 20px rgba(123, 31, 162, 0.3)", transition: "0.3s", "&:hover": { transform: "translateY(-3px)", boxShadow: "0 12px 25px rgba(123, 31, 162, 0.5)", background: "linear-gradient(135deg, #9c27b0, #6a1b9a)" } }}>التالي</Button>
                        </Box>
                        </Box>
                    </Fade>
                    )}

                    {step === 2 && (
                    <Fade in={step === 2} timeout={600}>
                        <Box component="form" onSubmit={handleSubmit} display="grid" gap={4}>
                        <Box display="flex" flexDirection="column" gap={2}>
                            {committeesList.map((committee, index) => (
                                <Grow in={true} timeout={(index + 1) * 200} key={committee.id}>
                                    <Card
                                    onClick={() => setForm({ ...form, applyTo: committee.id })}
                                    sx={{
                                        width: "100%", cursor: "pointer", borderRadius: "20px",
                                        border: form.applyTo === committee.id ? "2px solid #7b1fa2" : "1px solid rgba(0,0,0,0.05)",
                                        backgroundColor: form.applyTo === committee.id ? "rgba(123, 31, 162, 0.05)" : "rgba(255,255,255,0.6)",
                                        transition: "all 0.3s", position: "relative", overflow: "hidden",
                                        "&:hover": { transform: "translateX(-5px)", backgroundColor: "#fff", borderColor: "#ab47bc" }
                                    }}
                                    >
                                        <CardContent sx={{ display: "flex", alignItems: "center", p: 3, "&:last-child": { pb: 3 } }}>
                                            <Avatar sx={{ bgcolor: form.applyTo === committee.id ? "#7b1fa2" : "#f3e5f5", color: form.applyTo === committee.id ? "#fff" : "#7b1fa2", width: 50, height: 50, ml: 2 }}>{committee.icon}</Avatar>
                                            <Box flexGrow={1}>
                                                <Typography variant="h6" fontWeight="bold" sx={{ fontFamily: "Cairo", color: "#4a148c" }}>{committee.title}</Typography>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontFamily: "Cairo" }}>{committee.desc}</Typography>
                                            </Box>
                                            {form.applyTo === committee.id ? <CheckCircleIcon sx={{ color: "#7b1fa2" }} /> : <ChevronLeftIcon sx={{ color: "#ccc" }} />}
                                        </CardContent>
                                    </Card>
                                </Grow>
                            ))}
                        </Box>

                        {form.applyTo && (
                            <Fade in={true}>
                                <Box display="grid" gap={3} sx={{ mt: 2, p: 4, bgcolor: "rgba(255,255,255,0.5)", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.8)", backdropFilter: "blur(10px)" }}>
                                    
                                    <Box display="grid" gap={3}>
                                        <TextField fullWidth name="clubExperience" label="هل لك تجارب سابقة بالأندية الطلابية؟" placeholder="اذكر التفاصيل..." multiline rows={2} value={form.clubExperience || ""} onChange={handleChange} required sx={techInputSx} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={HistoryEduIcon} /></InputAdornment> }} />
                                    </Box>

                                    {form.applyTo === "HR" && (
                                        <Box sx={{ bgcolor: "rgba(123, 31, 162, 0.03)", p: 3, borderRadius: 4, border: "1px solid rgba(123, 31, 162, 0.2)", display: "grid", gap: 4, backdropFilter: "blur(10px)" }}>
                                            <Typography sx={{ fontFamily: "Cairo", fontWeight: "bold", color: "#4a148c", display: "flex", alignItems: "center", gap: 1, fontSize: "1.2rem" }}>
                                                <GroupsIcon /> التقييم الفني والمهاري:
                                            </Typography>

                                            <TextField 
                                                fullWidth 
                                                name="sheetsExp" 
                                                label="هل سبق لك العمل على Google Sheets؟" 
                                                placeholder="إذا كان الجواب نعم، حدثنا عن طبيعة تجربتك/عملك..." 
                                                multiline rows={2} 
                                                value={form.sheetsExp || ""} 
                                                onChange={handleChange} 
                                                required 
                                                sx={techInputSx} 
                                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={TableViewIcon} /></InputAdornment> }} 
                                            />

                                            <Box display="flex" flexDirection="column" alignItems="center" gap={1} sx={{ bgcolor: "#fff", p: 3, borderRadius: 4, boxShadow: "0 4px 20px rgba(123,31,162,0.05)" }}>
                                                <Typography component="legend" sx={{fontFamily: "Cairo", fontWeight: "bold", color: "#555", fontSize: "1rem"}}>مستواك في صياغة التقارير وتنسيقها؟</Typography>
                                                <Box sx={{ direction: "ltr", display: "flex", alignItems: "center", flexDirection: "column" }}>
                                                    <Rating 
                                                        name="reportsLevel" 
                                                        value={Number(form.reportsLevel) || 0} 
                                                        onChange={(event, newValue) => {
                                                            setForm({ ...form, reportsLevel: newValue });
                                                        }}
                                                        onChangeActive={(event, newHover) => {
                                                            setHoverReports(newHover);
                                                        }}
                                                        size="large"
                                                        icon={<StarIcon className="star-pop" fontSize="inherit" />}
                                                        emptyIcon={<StarBorderIcon fontSize="inherit" />}
                                                        sx={{ 
                                                            fontSize: "3.5rem", 
                                                            color: "#ffb400", 
                                                            "& .MuiRating-iconFilled": { filter: "drop-shadow(0 0 5px rgba(255, 180, 0, 0.5))" },
                                                        }} 
                                                    />
                                                    <Fade in={true} timeout={300}>
                                                        <Typography sx={{ mt: 1, fontFamily: "Cairo", fontWeight: "bold", color: "#7b1fa2", minHeight: "24px" }}>
                                                            {ratingLabels[hoverReports !== -1 ? hoverReports : form.reportsLevel] || ""}
                                                        </Typography>
                                                    </Fade>
                                                </Box>
                                            </Box>

                                            <Box display="flex" flexDirection="column" alignItems="center" gap={1} sx={{ bgcolor: "#fff", p: 3, borderRadius: 4, boxShadow: "0 4px 20px rgba(123,31,162,0.05)" }}>
                                                <Typography component="legend" sx={{fontFamily: "Cairo", fontWeight: "bold", color: "#555", fontSize: "1rem"}}>مستواك في إعداد نماذج Google Forms؟</Typography>
                                                <Box sx={{ direction: "ltr", display: "flex", alignItems: "center", flexDirection: "column" }}>
                                                    <Rating 
                                                        name="googleFormsLevel" 
                                                        value={Number(form.googleFormsLevel) || 0} 
                                                        onChange={(event, newValue) => {
                                                            setForm({ ...form, googleFormsLevel: newValue });
                                                        }}
                                                        onChangeActive={(event, newHover) => {
                                                            setHoverForms(newHover);
                                                        }}
                                                        size="large"
                                                        icon={<StarIcon className="star-pop" fontSize="inherit" />}
                                                        emptyIcon={<StarBorderIcon fontSize="inherit" />}
                                                        sx={{ 
                                                            fontSize: "3.5rem", 
                                                            color: "#ffb400",
                                                            "& .MuiRating-iconFilled": { filter: "drop-shadow(0 0 5px rgba(255, 180, 0, 0.5))" },
                                                        }} 
                                                    />
                                                    <Fade in={true} timeout={300}>
                                                        <Typography sx={{ mt: 1, fontFamily: "Cairo", fontWeight: "bold", color: "#7b1fa2", minHeight: "24px" }}>
                                                            {ratingLabels[hoverForms !== -1 ? hoverForms : form.googleFormsLevel] || ""}
                                                        </Typography>
                                                    </Fade>
                                                </Box>
                                            </Box>
                                        </Box>
                                    )}

                                    {form.applyTo === "MEDIA" && (
                                        <Box display="grid" gap={3}>
                                            <TextField fullWidth select name="mediaUnit" label="اختر الوحدة التي ترغب بالانضمام إليها" value={form.mediaUnit || ""} onChange={handleChange} required sx={techInputSx} SelectProps={{ MenuProps: menuPropsSx }}>
                                                <MenuItem value="Creativity">وحدة الإبداع</MenuItem>
                                                <MenuItem value="Execution">وحدة التنفيذ</MenuItem>
                                            </TextField>

                                            {form.mediaUnit === "Creativity" && (
                                                <Box sx={{ bgcolor: "rgba(123, 31, 162, 0.05)", p: 2, borderRadius: 2, border: "1px dashed #7b1fa2" }}>
                                                    <Typography sx={{ fontFamily: "Cairo", fontWeight: "bold", color: "#4a148c", mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
                                                        <AutoAwesomeIcon /> مهام وحدة الإبداع:
                                                    </Typography>
                                                    <Typography sx={{ fontFamily: "Cairo", fontSize: "0.9rem", color: "#555", mb: 2 }}>
                                                        توليد أفكار المحتوى، كتابة النصوص، بناء الكونسبت، قيادة التوجه الإبداعي.
                                                    </Typography>
                                                    
                                                    <Typography sx={{ fontFamily: "Cairo", fontWeight: "bold", color: "#7b1fa2", mb: 1 }}>
                                                        سيناريو إبداعي:
                                                    </Typography>
                                                    <Typography sx={{ fontFamily: "Cairo", fontSize: "0.9rem", color: "#333", mb: 2, lineHeight: 1.6 }}>
                                                        تخيّل أن عندنا فعالية بعنوان: <strong>"أسبوع التعريف بالتخصصات في كلية إدارة الأعمال"</strong>.<br/>
                                                        نحتاج فكرة محتوى واحدة قوية (فيديو أو حملة أو بوست أو فكرة أُخرى في بالك 👀).
                                                    </Typography>
                                                    
                                                    <TextField 
                                                        fullWidth 
                                                        name="creativeScenario" 
                                                        label="اكتب لنا: الفكرة؟ الهدف منها؟ كيف ستُنفذ بشكل مختصر؟" 
                                                        multiline rows={4} 
                                                        value={form.creativeScenario || ""} 
                                                        onChange={handleChange} 
                                                        required sx={techInputSx} 
                                                        InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={EditIcon} /></InputAdornment> }} 
                                                    />
                                                </Box>
                                            )}

                                            {form.mediaUnit === "Execution" && (
                                                <Box sx={{ bgcolor: "rgba(123, 31, 162, 0.05)", p: 2, borderRadius: 2, border: "1px dashed #7b1fa2" }}>
                                                    <Typography sx={{ fontFamily: "Cairo", fontWeight: "bold", color: "#4a148c", mb: 1, display: "flex", alignItems: "center", gap: 1 }}>
                                                        <DesignServicesIcon /> مهام وحدة التنفيذ:
                                                    </Typography>
                                                    <Typography sx={{ fontFamily: "Cairo", fontSize: "0.9rem", color: "#555", mb: 2 }}>
                                                        التصوير، المونتاج، التصميم، وإخراج المحتوى بصريًا وفق الهوية المعتمدة.
                                                    </Typography>

                                                    <TextField
                                                        fullWidth
                                                        name="executionSkills"
                                                        label="ما هي البرامج التي تجيد استخدامها؟ (تصميم/مونتاج/تصوير)"
                                                        placeholder="Photoshop, Premiere, Canva..."
                                                        multiline rows={2}
                                                        value={form.executionSkills || ""}
                                                        onChange={handleChange}
                                                        required
                                                        sx={techInputSx}
                                                        InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={HandymanIcon} /></InputAdornment> }}
                                                    />

                                                    <Typography sx={{ fontFamily: "Cairo", fontSize: "0.95rem", color: "#333", mb: 1, mt: 2 }}>
                                                        أرفق أفضل عمل أنجزته ويعبّر عن مهارتك (تصميم / تصوير / فيديو / مونتاج)
                                                    </Typography>
                                                    
                                                    <Button component="label" variant="outlined" startIcon={fileName ? <CheckCircleIcon /> : <CloudUploadIcon />} sx={{ width: "100%", py: 2, borderRadius: "14px", borderStyle: "dashed", borderWidth: "2px", color: fileName ? "#2e7d32" : "#7b1fa2", borderColor: fileName ? "#2e7d32" : "#7b1fa2", fontFamily: "Cairo", fontWeight: "bold", bgcolor: "rgba(255,255,255,0.5)" }}>
                                                        {fileName ? `تم الرفع: ${fileName}` : "اضغط لرفع الملف أو رابط الأعمال"}
                                                        <input type="file" hidden onChange={handleFileUpload} accept="image/*,.pdf,.mp4" />
                                                    </Button>
                                                </Box>
                                            )}
                                        </Box>
                                    )}

                                    {form.applyTo === "BUILDATHON" && (
                                        <Box display="grid" gap={3}>
                                            <TextField fullWidth name="hackathonParticipation" label="حدثنا عن تجربتك في المشاركة بالهاكاثونات أو المعسكرات." placeholder="اذكر التفاصيل..." multiline rows={2} value={form.hackathonParticipation || ""} onChange={handleChange} required sx={techInputSx} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={EmojiEventsIcon} /></InputAdornment> }} />
                                            <TextField fullWidth name="eventOrganization" label="هل ساهمت في تنظيم فعاليات أو أحداث كبرى مسبقاً؟" placeholder="اذكر التفاصيل..." multiline rows={2} value={form.eventOrganization || ""} onChange={handleChange} required sx={techInputSx} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={EventAvailableIcon} /></InputAdornment> }} />
                                        </Box>
                                    )}

                                    {form.applyTo === "ROWAD" && (
                                        <Box display="grid" gap={3}>
                                            <TextField fullWidth select name="rowadSpecialty" label="اختر المسار الذي ترغب بالانضمام إليه" value={form.rowadSpecialty || ""} onChange={handleChange} required sx={techInputSx} SelectProps={{ MenuProps: menuPropsSx }}>
                                                <MenuItem value="Dialogue">جلسات حوارية</MenuItem>
                                                <MenuItem value="Workshops">ورش عمل</MenuItem>
                                                <MenuItem value="Both">الاثنين معاً</MenuItem>
                                            </TextField>

                                        

                                            {(form.rowadSpecialty === "Workshops" || form.rowadSpecialty === "Both" || form.rowadSpecialty === "Dialogue") && (
                                                <TextField fullWidth name="workshopPart" label="هل سبق لك المشاركة في جلسات حوارية أو ورش عمل؟" placeholder="حدثنا عن تجربتك..." multiline rows={2} value={form.workshopPart || ""} onChange={handleChange} required sx={techInputSx} InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={Diversity3Icon} /></InputAdornment> }} />
                                            )}

                                            <TextField 
                                                fullWidth 
                                                name="rowadOrg" 
                                                label="هل سبق لك المساهمة في تنظيم أو إدارة ورش عمل أو جلسات حوارية؟" 
                                                placeholder="اذكر التفاصيل..." 
                                                multiline rows={2} 
                                                value={form.rowadOrg || ""} 
                                                onChange={handleChange} 
                                                required sx={techInputSx} 
                                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={ManageAccountsIcon} /></InputAdornment> }} 
                                            />
                                            <TextField 
                                                fullWidth 
                                                name="rowadIdeas" 
                                                label="شاركنا أفكاراً إبداعية لورش عمل أو جلسات حوارية تتمنى رؤيتها في النادي" 
                                                placeholder="..." 
                                                multiline rows={2} 
                                                value={form.rowadIdeas || ""} 
                                                onChange={handleChange} 
                                                required sx={techInputSx} 
                                                InputProps={{ startAdornment: <InputAdornment position="start"><StyledIcon Icon={LightbulbCircleIcon} /></InputAdornment> }} 
                                            />
                                        </Box>
                                    )}
                                    
                                    {form.applyTo !== "ROWAD" && (
                                        <TextField fullWidth name="motivation" label="ما الذي ألهمك لاختيار هذه اللجنة؟" placeholder="حدثنا عن شغفك..." multiline rows={3} value={form.motivation || ""} onChange={handleChange} required sx={techInputSx} />
                                    )}
                                </Box>
                            </Fade>
                        )}

                        <Box display="flex" gap={2} mt={2}>
                            <Button type="button" onClick={handleBack} variant="outlined" fullWidth sx={{ py: 2, borderRadius: "16px", borderColor: "#7b1fa2", color: "#7b1fa2", fontFamily: "Cairo", fontWeight: "bold", borderWidth: "2px", "&:hover": { borderWidth: "2px", backgroundColor: "rgba(123, 31, 162, 0.04)" } }}>رجوع</Button>
                            <Button type="submit" variant="contained" fullWidth sx={{ py: 2, borderRadius: "16px", background: "linear-gradient(135deg, #7b1fa2, #4a148c)", fontFamily: "Cairo", fontWeight: "bold", fontSize: "1.1rem", boxShadow: "0 8px 25px rgba(123, 31, 162, 0.3)", backgroundImage: "linear-gradient(135deg, #7b1fa2, #4a148c)", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite", "&:hover": { backgroundPosition: "right center" } }}>
                            {loading ? <CircularProgress size={28} color="inherit" /> : "إرسال الطلب"}
                            </Button>
                        </Box>
                        </Box>
                    </Fade>
                    )}
                </>
            )}
            
            <Box mt={6} textAlign="center" borderTop="1px solid rgba(123,31,162,0.1)" pt={3}>
                <Typography variant="body2" sx={{ fontFamily: "Cairo", color: "#666", fontSize: "0.85rem", opacity: 0.8 }}>
                    النادي الثقافي الاجتماعي في كلية إدارة الأعمال | جامعة الملك سعود © 2026
                </Typography>
            </Box>

          </CardContent>
        </Card>
      </Box>
    </>
  );
}