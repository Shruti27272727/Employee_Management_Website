using System;
using System.Security.Cryptography;
using System.Text;

namespace App1.Server.Helpers
{
    public static class PasswordHelper
    {
        private static readonly byte[] Key = Encoding.UTF8.GetBytes("1234567890123456"); // must be 16 bytes

        public static string DecryptPassword(string cipherText)
        {
            if (string.IsNullOrWhiteSpace(cipherText)) return string.Empty;

            var cipherBytes = Convert.FromBase64String(cipherText);

            using var aes = Aes.Create();
            aes.Key = Key;
            aes.IV = new byte[16]; // must match frontend IV
            aes.Padding = PaddingMode.PKCS7;

            using var decryptor = aes.CreateDecryptor();
            var plainBytes = decryptor.TransformFinalBlock(cipherBytes, 0, cipherBytes.Length);
            return Encoding.UTF8.GetString(plainBytes);
        }
    }
}
