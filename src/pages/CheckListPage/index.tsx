import { useState } from "react";
import {
  Container,
  Stack,
  Typography,
  Paper,
  Divider,
  Button,
  Box,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { v4 as uuid } from "uuid";
import { useNavigate } from "react-router-dom";
import { ChecklistItem, ChecklistDocument } from "../../types/checklist";
import { save } from "../../utils/storage";
import CompanyForm from "./components/CompanyForm";
import ChecklistSection from "./components/ChecklistSection";
import itemsChecklist from "./utils/items";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionPaper = motion(Paper);

const ChecklistPage = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState({
    razaoSocial: "",
    nomeFantasia: "",
    cnpj: "",
    endereco: "",
    responsavelTecnico: "",
  });

  const [items, setItems] = useState<ChecklistItem[]>(itemsChecklist);

  const handleAnswerChange = (
    item: ChecklistItem,
    answer: "SIM" | "NAO" | "NA"
  ) => {
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, answer } : i))
    );
  };

  const handleSave = () => {
    const doc: ChecklistDocument = {
      id: uuid(),
      title: company.razaoSocial || "Manual sem título",
      company,
      checklist: items,
      createdAt: new Date().toISOString(),
    };
    save(doc);
    navigate(`/manual-loading/${doc.id}`);
  };

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.section!]) acc[item.section!] = [];
    acc[item.section!].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <MotionBox
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          color: "white",
          background: "linear-gradient(135deg, #4F46E5, #9333EA)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              color: "white",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
            }}
          >
            Voltar
          </Button>

          <Typography variant="h5" fontWeight={700}>
            Novo Checklist
          </Typography>
        </Stack>
      </MotionBox>

      <MotionPaper
        elevation={0}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,0,0,0.1)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <CompanyForm company={company} onChange={setCompany} />

        <Divider sx={{ my: 3 }} />

        <Typography
          variant="h6"
          fontWeight={600}
          sx={{ color: "#4F46E5" }}
          gutterBottom
        >
          Itens de Verificação
        </Typography>

        {Object.entries(grouped).map(([section, group]) => (
          <ChecklistSection
            key={section}
            section={section}
            items={group}
            onAnswerChange={handleAnswerChange}
          />
        ))}

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 2,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
            }}
            onClick={handleSave}
          >
            Salvar e Gerar Manual
          </Button>
        </motion.div>
      </MotionPaper>
    </Container>
  );
};

export default ChecklistPage;
