import React, { useEffect, useState } from 'react';

import { Box, Button, Card, Divider, Typography } from '@mui/material';

import { getBankAccount } from 'src/actions/bankAccounts';
import { useSearchParams } from 'next/navigation';

export const OrderDetailsBankAccounts = ({ setChoosedAccount, choosedAccount }) => {
  const params = useSearchParams();
  const showAccountForPrint = params.get('bank');
  const [bankAccounts, setBankAccounts] = useState([]);

  useEffect(() => {
    getBankAccount().then((res) => setBankAccounts(res.account));
  }, []);

  return (
    <Card className={`print-avoid-break ${showAccountForPrint === 'false' && 'printOff'}`}>
      <Typography sx={{ px: 1, py: 1 }} variant="body1">
        اطلاعات حساب بانکی
      </Typography>
      <Box maxHeight={400} sx={{ overflowY: 'auto' }}>
        {bankAccounts.map((account) => {
          const showAccoutn = +showAccountForPrint === +account.id;
          return (
            <Box key={account.card_number} className={`${showAccoutn ? '' : 'printOff'}`}>
              <Divider sx={{ borderStyle: 'dashed' }} />
              <Box display="flex" flexDirection="column" gap={2} px={3} py={2}>
                <Typography variant="body2">به نام : {account.name}</Typography>
                <Typography variant="body2">
                  شماره کارت : <span dir="ltr">{account.card_number} </span>
                </Typography>
                <Typography variant="body2">شماره شبا : {account.sheba_number}</Typography>
                <Button
                  className="printOff"
                  variant={choosedAccount === account.id ? 'outlined' : 'contained'}
                  onClick={() =>
                    setChoosedAccount((prev) => (prev === account.id ? false : account.id))
                  }
                >
                  انتخاب
                </Button>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Card>
  );
};
