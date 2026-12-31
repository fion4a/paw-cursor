// mouse-helper.c — pembaca klik & scroll mouse untuk Cat Cursor (Windows).
//
// Kenapa ada file ini: overlay kucing tembus klik, jadi Electron tidak
// menerima event klik/scroll global. Helper kecil ini memakai Raw Input
// Windows (bukan keyboard hook) dan hanya melaporkan 4 hal ke aplikasi
// lewat stdout: "left", "right", "middle", "scroll".
// Tidak membaca keyboard, tidak ada jaringan, tidak menyimpan apa pun.
// Kode ini terbuka, silakan dibaca. Kompilasi:
//   x86_64-w64-mingw32-gcc -O2 -mwindows -static -o mouse-helper.exe mouse-helper.c -luser32
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <string.h>

static HANDLE g_out = NULL;
static HWND g_hwnd = NULL;

static void emit(const char *line) {
    if (!g_out || g_out == INVALID_HANDLE_VALUE) return;
    DWORD written = 0;
    WriteFile(g_out, line, (DWORD)strlen(line), &written, NULL);
}

// Keluar sendiri kalau aplikasi utama menutup pipa stdin (aplikasi ditutup).
static DWORD WINAPI stdinWatcher(LPVOID param) {
    char buf[64];
    DWORD read = 0;
    HANDLE in = GetStdHandle(STD_INPUT_HANDLE);
    while (in && in != INVALID_HANDLE_VALUE &&
           ReadFile(in, buf, sizeof(buf), &read, NULL) && read > 0) {
        // abaikan isi, hanya peduli pipa masih terbuka
    }
    if (g_hwnd) PostMessage(g_hwnd, WM_CLOSE, 0, 0);
    return 0;
}

static LRESULT CALLBACK wndProc(HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    if (msg == WM_INPUT) {
        UINT size = 0;
        GetRawInputData((HRAWINPUT)lParam, RID_INPUT, NULL, &size, sizeof(RAWINPUTHEADER));
        if (size > 0 && size < 4096) {
            BYTE buffer[4096];
            if (GetRawInputData((HRAWINPUT)lParam, RID_INPUT, buffer, &size,
                                sizeof(RAWINPUTHEADER)) == size) {
                RAWINPUT *raw = (RAWINPUT *)buffer;
                if (raw->header.dwType == RIM_TYPEMOUSE) {
                    USHORT flags = raw->data.mouse.usButtonFlags;
                    if (flags & RI_MOUSE_LEFT_BUTTON_DOWN) emit("left\n");
                    if (flags & RI_MOUSE_RIGHT_BUTTON_DOWN) emit("right\n");
                    if (flags & RI_MOUSE_MIDDLE_BUTTON_DOWN) emit("middle\n");
                    if (flags & RI_MOUSE_WHEEL) emit("scroll\n");
                }
            }
        }
        return 0;
    }
    if (msg == WM_DESTROY) {
        PostQuitMessage(0);
        return 0;
    }
    return DefWindowProc(hwnd, msg, wParam, lParam);
}

int WINAPI WinMain(HINSTANCE hInst, HINSTANCE hPrev, LPSTR cmdLine, int showCmd) {
    (void)hPrev; (void)cmdLine; (void)showCmd;
    g_out = GetStdHandle(STD_OUTPUT_HANDLE);

    WNDCLASSA wc;
    memset(&wc, 0, sizeof(wc));
    wc.lpfnWndProc = wndProc;
    wc.hInstance = hInst;
    wc.lpszClassName = "CatCursorMouseHelper";
    if (!RegisterClassA(&wc)) return 1;

    HWND hwnd = CreateWindowExA(0, wc.lpszClassName, "CatCursorMouseHelper",
                                0, 0, 0, 0, 0, NULL, NULL, hInst, NULL);
    if (!hwnd) return 1;
    g_hwnd = hwnd;

    RAWINPUTDEVICE rid;
    rid.usUsagePage = 0x01; // generic desktop
    rid.usUsage = 0x02;     // mouse
    rid.dwFlags = RIDEV_INPUTSINK; // terima walau jendela tidak fokus
    rid.hwndTarget = hwnd;
    if (!RegisterRawInputDevices(&rid, 1, sizeof(rid))) return 1;

    CreateThread(NULL, 0, stdinWatcher, NULL, 0, NULL);
    emit("ready\n");

    MSG m;
    while (GetMessage(&m, NULL, 0, 0) > 0) {
        TranslateMessage(&m);
        DispatchMessage(&m);
    }
    return 0;
}
