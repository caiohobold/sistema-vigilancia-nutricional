import { Stack, TextField, Typography } from "@mui/material";
import { formatCnpj } from "../../../../utils/stringUtils";

const CompanyForm = ({ company, onChange }: any) => {
  return (
    <>
      <Typography
        variant="h6"
        fontWeight={600}
        sx={{ color: "#4F46E5" }}
        gutterBottom
      >
        Identificação
      </Typography>

      <Stack spacing={2}>
        <TextField
          fullWidth
          size="small"
          label="Razão Social"
          value={company.razaoSocial}
          onChange={(e) =>
            onChange({ ...company, razaoSocial: e.target.value })
          }
        />

        <TextField
          fullWidth
          size="small"
          label="Nome Fantasia"
          value={company.nomeFantasia}
          onChange={(e) =>
            onChange({ ...company, nomeFantasia: e.target.value })
          }
        />

        <TextField
          fullWidth
          size="small"
          label="CNPJ"
          value={company.cnpj}
          onChange={(e) =>
            onChange({ ...company, cnpj: formatCnpj(e.target.value) })
          }
        />

        <TextField
          fullWidth
          size="small"
          label="Endereço"
          value={company.endereco}
          onChange={(e) => onChange({ ...company, endereco: e.target.value })}
        />

        <TextField
          fullWidth
          size="small"
          label="Responsável Técnico"
          value={company.responsavelTecnico}
          onChange={(e) =>
            onChange({ ...company, responsavelTecnico: e.target.value })
          }
        />
      </Stack>
    </>
  );
};

export default CompanyForm;
