import {
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  List,
  ListItemText,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";
import { loadAll } from "../utils/storage";
import AddIcon from "@mui/icons-material/Add";
import ChecklistIcon from "@mui/icons-material/Checklist";
import DownloadIcon from "@mui/icons-material/Download";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionPaper = motion(Paper);

const Home = () => {
  const docs = loadAll();

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <MotionBox
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{
          p: 4,
          borderRadius: 3,
          mb: 4,
          textAlign: "center",
          background: "linear-gradient(135deg, #4F46E5, #9333EA)",
          color: "white",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <Typography variant="h4" fontWeight={700}>
          NutriGuide
        </Typography>

        <Typography variant="body1" mt={1} sx={{ opacity: 0.9 }}>
          Ferramenta para checklist e geração do Manual de Boas Práticas.
        </Typography>
      </MotionBox>

      <Stack direction="row" justifyContent="center" mb={3}>
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Button
            component={Link}
            to="/checklist"
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
            }}
          >
            Novo Checklist
          </Button>
        </motion.div>
      </Stack>

      <Typography variant="h6" fontWeight={600} mb={1}>
        Checklists salvos
      </Typography>

      <MotionPaper
        elevation={0}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,0,0,0.08)",
          p: 1,
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <List>
          {docs.length === 0 && (
            <ListItemText
              primary="Nenhum checklist salvo ainda."
              sx={{ p: 2, textAlign: "center", opacity: 0.7 }}
            />
          )}

          {docs.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              style={{ borderRadius: 12 }}
            >
              <Paper
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 2,
                  background: "rgba(99,102,241,0.05)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                <Typography variant="subtitle1" fontWeight={600}>
                  {doc.title}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {new Date(doc.createdAt).toLocaleString()}
                </Typography>

                <Stack direction="row" spacing={2} mt={2}>
                  <Button
                    component={Link}
                    to={`/checklist/${doc.id}`}
                    variant="outlined"
                    startIcon={<ChecklistIcon />}
                    sx={{
                      py: 1,
                      borderRadius: 3,
                      background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                      boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                      color: "white",
                      fontWeight: "700",
                    }}
                  >
                    Checklist
                  </Button>

                  {doc.manualPdf && (
                    <Button
                      component="a"
                      href={doc.manualPdf}
                      download
                      variant="contained"
                      startIcon={<DownloadIcon />}
                      sx={{
                        py: 1,
                        borderRadius: 3,
                        background: "linear-gradient(135deg,rgb(0, 0, 255),rgb(20, 0, 65))",
                        boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                        color: "white",
                        fontWeight: "700",
                      }}
                    >
                      Baixar Manual
                    </Button>
                  )}
                  {!doc.manualPdf && (
                    <Button disabled variant="outlined">
                      Gerando...
                    </Button>
                  )}
                </Stack>
              </Paper>
            </motion.div>
          ))}
        </List>
      </MotionPaper>
    </Container>
  );
};

export default Home;
