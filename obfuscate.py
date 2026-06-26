import os
import re
import shutil
import base64

# 1. Mapeamento de Classes (Opcional)
CLASS_MAPPING = {}

# 2. Mapeamento de IDs (Opcional)
ID_MAPPING = {}

# Palavras-chave reservadas em JS e APIs que não devem ser obfuscadas no script
RESERVED_AND_APIS = {
    # JS Keywords
    "break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export",
    "extends", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "return", "super", "switch",
    "this", "throw", "try", "typeof", "var", "void", "while", "with", "yield", "let", "static", "enum", "await",
    "true", "false", "null", "undefined",
    
    # DOM APIs and properties
    "window", "document", "console", "Math", "Date", "RegExp", "String", "Number", "Array", "Object", "JSON", 
    "parseInt", "parseFloat", "encodeURIComponent", "decodeURIComponent", "atob", "btoa", "setTimeout", "setInterval",
    "Error", "FormData", "XMLHttpRequest", "fetch", "Headers", "Request", "Response", "DOMContentLoaded",
    "addEventListener", "querySelector", "querySelectorAll", "getElementById", "createElement", "appendChild",
    "getAttribute", "setAttribute", "removeAttribute", "classList", "add", "remove", "toggle", "contains",
    "style", "maxHeight", "scrollHeight", "textContent", "value", "trim", "length", "test", "replace", 
    "target", "slice", "toISOString", "split", "toDateString", "toLocaleDateString", "forEach", "closest",
    "scrollIntoView", "behavior", "disabled", "className", "type", "innerHTML", "getAttributeNames",
    "innerText", "opacity", "transform", "transition", "overflow", "scrollY",
    "preventDefault", "IntersectionObserver", "observe", "unobserve", "isIntersecting", "entries", "entry", "observer",
    "options", "root", "rootMargin", "threshold",
    
    # Funções globais chamadas inline no HTML (Crucial manter original!)
    "resetFormState"
}

def replace_selectors(content, class_map, id_map):
    # Substituir IDs
    sorted_ids = sorted(id_map.keys(), key=len, reverse=True)
    for key in sorted_ids:
        val = id_map[key]
        content = re.sub(rf'\b{key}\b', val, content)
        
    # Substituir Classes
    sorted_classes = sorted(class_map.keys(), key=len, reverse=True)
    for key in sorted_classes:
        val = class_map[key]
        content = re.sub(rf'\b{key}\b', val, content)
        
    return content

def minify_css(css_code):
    # Remover comentários /* ... */
    css_code = re.sub(r'/\*[\s\S]*?\*/', '', css_code)
    # Colapsar espaços
    css_code = re.sub(r'\s+', ' ', css_code)
    # Remover espaços ao redor de chaves e pontuações
    css_code = re.sub(r'\s*([\{\}:;,])\s*', r'\1', css_code)
    return css_code.strip()

def obfuscate_js(js_code):
    # 1. Remover comentários e extrair strings
    pattern = re.compile(
        r'(?P<comment_multi>/\*[\s\S]*?\*/)'
        r'|(?P<comment_single>//.*?$)'
        r'|(?P<string_double>"(?:[^"\\]|\\.)*")'
        r'|(?P<string_single>\'(?:[^\'\\]|\\.)*\')'
        , re.MULTILINE
    )

    strings = []
    
    def replacer(match):
        gd = match.groupdict()
        if gd['comment_multi'] or gd['comment_single']:
            return ' '
        elif gd['string_double']:
            s = match.group('string_double')
            val = s[1:-1]
            if val not in strings:
                strings.append(val)
            idx = strings.index(val)
            return f"_0x_str({idx})"
        elif gd['string_single']:
            s = match.group('string_single')
            val = s[1:-1]
            if val not in strings:
                strings.append(val)
            idx = strings.index(val)
            return f"_0x_str({idx})"
        return match.group(0)

    js_code_no_str = pattern.sub(replacer, js_code)

    # 2. Identificar variáveis personalizadas
    all_idents = re.findall(r'\b[a-zA-Z_$][a-zA-Z0-9_$]*\b', js_code_no_str)
    custom_vars = set()
    for ident in all_idents:
        if ident in RESERVED_AND_APIS:
            continue
        if ident.startswith("_0x_"):
            continue
        custom_vars.add(ident)
        
    sorted_vars = sorted(list(custom_vars), key=len, reverse=True)

    # 3. Renomear variáveis
    for i, var_name in enumerate(sorted_vars):
        obf_var = f"_0x_v{i:x}"
        js_code_no_str = re.sub(rf'\b{var_name}\b', obf_var, js_code_no_str)
    
    # 4. Codificar strings em base64 e injetar runtime helper
    b64_table = []
    for s in strings:
        b64_val = base64.b64encode(s.encode('utf-8')).decode('utf-8')
        b64_table.append(b64_val)
        
    b64_table_js = "[" + ",".join(f'"{x}"' for x in b64_table) + "]"
    
    helper = (
        f"const _0x_tbl = {b64_table_js};\n"
        f"function _0x_str(i) {{ return atob(_0x_tbl[i]); }}\n"
    )
    
    final_js = helper + js_code_no_str
    
    # 5. Minificação básica
    lines = final_js.split('\n')
    clean_lines = []
    for line in lines:
        line_stripped = line.strip()
        if line_stripped:
            clean_lines.append(line_stripped)
            
    return "\n".join(clean_lines)

def run_obfuscation():
    src_dir = "./src"
    root_dir = "."
    
    # 1. Criar diretório de backup /src se não existir para o código limpo
    if not os.path.exists(src_dir):
        print("Criando pasta 'src/' para armazenar o código de desenvolvimento limpo...")
        os.makedirs(src_dir)
        
        # Copiar index.html, style.css, script.js originais para a pasta src/
        for filename in ["index.html", "style.css", "script.js"]:
            if os.path.exists(filename):
                shutil.copy2(filename, os.path.join(src_dir, filename))
                print(f"Copiado {filename} limpo para {src_dir}/{filename}")

    # 2. Ler os arquivos limpos do /src
    print("Carregando arquivos de desenvolvimento a partir de 'src/'...")
    with open(os.path.join(src_dir, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()
    with open(os.path.join(src_dir, "style.css"), "r", encoding="utf-8") as f:
        css = f.read()
    with open(os.path.join(src_dir, "script.js"), "r", encoding="utf-8") as f:
        js = f.read()

    # 3. Aplicar mapeamento de seletores
    print("Mapeando classes e IDs...")
    html_obf = replace_selectors(html, CLASS_MAPPING, ID_MAPPING)
    css_obf = replace_selectors(css, CLASS_MAPPING, ID_MAPPING)
    js_obf = replace_selectors(js, CLASS_MAPPING, ID_MAPPING)
    
    # 4. Minificar/Obfuscar
    print("Minificando e obfuscando CSS...")
    css_final = minify_css(css_obf)
    
    print("Obfuscando e minificando JavaScript...")
    js_final = obfuscate_js(js_obf)
    
    print("Minificando HTML...")
    html_final = re.sub(r'<!--[\s\S]*?-->', '', html_obf)
    html_lines = html_final.split('\n')
    html_final = "\n".join([line.strip() for line in html_lines if line.strip()])

    # 5. Escrever de volta na raiz
    print("Gravando arquivos obfuscados na raiz...")
    with open(os.path.join(root_dir, "index.html"), "w", encoding="utf-8") as f:
        f.write(html_final)
    with open(os.path.join(root_dir, "style.css"), "w", encoding="utf-8") as f:
        f.write(css_final)
    with open(os.path.join(root_dir, "script.js"), "w", encoding="utf-8") as f:
        f.write(js_final)

    # 6. Sincronizar com o diretório de rascunhos do usuário (se configurado/existente)
    scratch_dir = "C:/Users/N.M.A.B/.gemini/antigravity/scratch/consultoria-premium"
    if os.path.exists(scratch_dir):
        print("Sincronizando arquivos obfuscados com a pasta scratch...")
        shutil.copy2(os.path.join(root_dir, "index.html"), os.path.join(scratch_dir, "index.html"))
        shutil.copy2(os.path.join(root_dir, "style.css"), os.path.join(scratch_dir, "style.css"))
        shutil.copy2(os.path.join(root_dir, "script.js"), os.path.join(scratch_dir, "script.js"))

    print("Processo de obfuscação concluído com sucesso!")

if __name__ == "__main__":
    run_obfuscation()
