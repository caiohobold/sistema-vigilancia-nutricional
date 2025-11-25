import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Typography, CircularProgress } from "@mui/material";
import { motion } from "framer-motion";
import { loadById, save } from "../../utils/storage";

const MotionBox = motion(Box);

const ManualLoadingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const doc = loadById(id!);

      if (doc) {
        doc.manualPdf = "/manual_boas_praticas.pdf";
        save(doc);
      }

      navigate("/");
    }, 7000);

    return () => clearTimeout(timer);
  }, [id]);

  return (
    <MotionBox
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #4F46E5, #9333EA)",
        color: "white",
        textAlign: "center",
        padding: 3,
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <CircularProgress size={90} thickness={3} color="inherit" />
      </motion.div>

      <Typography variant="h4" fontWeight={700} mt={4}>
        Gerando Manual de Boas Práticas
      </Typography>

      <Typography variant="body1" mt={2} sx={{ opacity: 0.8 }}>
        Isso pode levar alguns segundos...
      </Typography>
    </MotionBox>
  );
};

export default ManualLoadingPage;
