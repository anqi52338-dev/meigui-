package cn.rosepalais.phone;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.security.*;
import java.util.Arrays;

/** Desktop release tool only. This class must not be packaged in the app. */
public final class SignWeb {
    public static void main(String[] args) throws Exception {
        Path dir=Paths.get(args[0]), dist=Paths.get(args[1]);
        long revision=Long.parseLong(args[2]);
        char[] password=new String(Files.readAllBytes(dir.resolve("signing.password")),StandardCharsets.UTF_8).trim().toCharArray();
        KeyStore store=KeyStore.getInstance("PKCS12");
        try(InputStream key=Files.newInputStream(dir.resolve("rose-phone.p12"))){store.load(key,password);}
        Signature s=Signature.getInstance("SHA256withRSA");
        s.initSign((PrivateKey)store.getKey("rose-phone",password));
        Arrays.fill(password,'\0');
        byte[] zip=Files.readAllBytes(dist.resolve("live40.zip"));
        String hash=WebEdition.hex(MessageDigest.getInstance("SHA-256").digest(zip));
        s.update(WebEdition.signedData(revision,hash));
        String meta=revision+"\n"+hash+"\n"+WebEdition.hex(s.sign())+"\n";
        PublicKey pub=store.getCertificate("rose-phone").getPublicKey();
        WebEdition release=WebEdition.authenticate(meta,pub);
        release.unpack(zip);
        zip[0]^=1;
        try{release.unpack(zip);throw new AssertionError("Accepted invalid data");}catch(IOException expected){}
        try{WebEdition.authenticate((revision+1)+meta.substring(meta.indexOf('\n')),pub);throw new AssertionError("Accepted invalid revision");}catch(SignatureException expected){}
        Files.write(dist.resolve("live40.txt"),meta.getBytes(StandardCharsets.US_ASCII));
        System.out.println("Verified live web revision "+revision+" ("+zip.length+" bytes), rejected altered content and revision.");
    }
}
