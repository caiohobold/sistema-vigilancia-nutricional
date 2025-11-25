import {
  Container,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Stack,
  Box,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { loadById } from "../utils/storage";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionPaper = motion(Paper);

const ChecklistRespondidoPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const doc = loadById(id!);

  if (!doc)
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Typography>Documento não encontrado</Typography>
      </Container>
    );

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <MotionBox
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          background: "linear-gradient(135deg, #4F46E5, #9333EA)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          color: "white",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              color: "white",
              borderColor: "rgba(255,255,255,0.6)",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
            }}
          >
            Voltar
          </Button>

          <Typography variant="h5" fontWeight={700}>
            Manual de Boas Práticas
          </Typography>
        </Stack>
      </MotionBox>

      <MotionPaper
        elevation={0}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        sx={{
          p: { xs: 2, sm: 4 },
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,0,0,0.1)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <Typography variant="h4" fontWeight={700} mb={3}>
          {doc.title}
        </Typography>

        <Typography
          variant="h6"
          fontWeight={600}
          sx={{ color: "#4F46E5" }}
          mb={1}
        >
          Identificação
        </Typography>

        <Typography variant="body1" mb={3}>
          <strong>Razão Social:</strong> {doc.company.razaoSocial}
        </Typography>

        <Typography
          variant="h6"
          fontWeight={600}
          sx={{ color: "#4F46E5" }}
          mb={2}
        >
          Checklist
        </Typography>

        <Table size="small" sx={{ borderRadius: 3, overflow: "hidden" }}>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "rgba(99,102,241,0.15)",
                "& th": { fontWeight: 700 },
              }}
            >
              <TableCell>Item</TableCell>
              <TableCell>Pergunta</TableCell>
              <TableCell>Resposta</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {doc.checklist.map((it: any, index: number) => (
              <TableRow
                key={it.id}
                sx={{
                  backgroundColor:
                    index % 2 === 0 ? "rgba(0,0,0,0.02)" : "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(99,102,241,0.1)",
                  },
                }}
              >
                <TableCell>{it.id}</TableCell>
                <TableCell>{it.question}</TableCell>
                <TableCell>{it.answer}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </MotionPaper>
    </Container>
  );
};

export default ChecklistRespondidoPage;
