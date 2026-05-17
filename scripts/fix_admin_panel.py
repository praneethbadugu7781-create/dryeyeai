path = r"c:\dryeye\client\src\components\admin\DoctorAdminPanel.tsx"
with open(path, encoding="utf-8") as f:
    s = f.read()

old = """        <motion.div className="flex items-center gap-3 mb-6">
          <motion.div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </motion.div>
          <motion.div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </motion.div>
        </motion.div>"""

new = """        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <motion.div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </motion.div>
        </motion.div>"""

# fix the text block - use div not motion for text
new = """        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </div>
        </motion.div>"""

new = new.replace("</motion.div>\n\n        <form", "</div>\n\n        <form")

if old not in s:
    # try current broken version
    old = """        <div className="flex items-center gap-3 mb-6">
          <motion.div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </motion.div>
          <motion.div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </motion.div>
        </motion.div>"""

    new = """        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </div>
        </motion.div>"""
    new = new.replace("</motion.div>\n\n        <form", "</motion.div>\n\n        <form").replace(
        "        </motion.div>\n\n        <form", "        </div>\n\n        <form"
    )

s = s.replace(old, new) if old in s else s

# brute fix known bad patterns
s = s.replace(
    """          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </motion.div>
          <motion.div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </motion.div>
        </motion.div>""",
    """          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Doctor Admin</h2>
            <p className="text-sm text-slate-400">View patient appointment requests</p>
          </div>
        </div>""",
)

with open(path, "w", encoding="utf-8") as f:
    f.write(s)
print("done")
