package cn.rosepalais.phone;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.util.*;
import java.util.zip.*;

/** A single, signed set of web UI files. No native code or user data. */
final class WebEdition {
    static final int LIMIT = 4 * 1024 * 1024;
    final long revision;
    final String digest;
    private final Map<String,byte[]> files;

    private WebEdition(long revision, String digest, Map<String,byte[]> files) {
        this.revision = revision;
        this.digest = digest;
        this.files = files;
    }
    InputStream open(String path) {
        byte[] b = files.get(path);
        return b == null ? null : new ByteArrayInputStream(b);
    }
    static byte[] read(InputStream in, int limit) throws IOException {
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        for (int n; (n=in.read(b))!=-1;) {
            if (n>limit-output.size()) throw new IOException("Size limit");
            output.write(b,0,n);
        }
        return output.toByteArray();
    }
    static String hex(byte[] data) {
        StringBuilder b = new StringBuilder();
        for (byte v:data) b.append(Integer.toHexString(256+(v&255)).substring(1));
        return b.toString();
    }
    static byte[] signedData(long revision,String digest) {
        return ("rose-web-40\n"+revision+"\n"+digest).getBytes(StandardCharsets.US_ASCII);
    }
    static WebEdition authenticate(String header, PublicKey key) throws Exception {
        String[] fields = header.trim().split("\n");
        if (fields.length!=3 || !fields[0].matches("[1-9][0-9]{0,17}") ||
            !fields[1].matches("[0-9a-f]{64}") || !fields[2].matches("[0-9a-f]{768}"))
            throw new IOException("Invalid release");
        long revision = Long.parseLong(fields[0]);
        byte[] signature = new byte[fields[2].length()/2];
        for(int i=0;i<signature.length;i++)signature[i]=(byte)Integer.parseInt(fields[2].substring(i*2,i*2+2),16);
        Signature verifier = Signature.getInstance("SHA256withRSA");
        verifier.initVerify(key);
        verifier.update(signedData(revision,fields[1]));
        if(!verifier.verify(signature)) throw new SignatureException();
        return new WebEdition(revision,fields[1],Collections.emptyMap());
    }
    WebEdition unpack(byte[] zip) throws Exception {
        if(!hex(MessageDigest.getInstance("SHA-256").digest(zip)).equals(digest))
            throw new IOException("Incomplete download");
        Map<String,byte[]> web = new HashMap<>();
        try(ZipInputStream in = new ZipInputStream(new ByteArrayInputStream(zip))) {
            int left=12*1024*1024;
            for(ZipEntry e;(e=in.getNextEntry())!=null;) {
                String name=e.getName();
                if(!name.matches("[a-zA-Z0-9_-]+\\.(js|html|css|webmanifest|png)") ||
                   web.size()>=512 || web.containsKey(name) || name.equals("native30.js"))
                    throw new IOException("Invalid entry");
                byte[] content=read(in,left);
                left-=content.length;
                web.put(name,content);
            }
        }
        if(!web.containsKey("index.html")||!web.containsKey("app.js"))throw new IOException("Missing entry");
        return new WebEdition(revision,digest,web);
    }
}
