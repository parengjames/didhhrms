import { Head, Link, router, useForm } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import {
    Search,
    FolderCog,
    Plus,
    Pencil,
    Trash2,
    X,
    Eye,
    Download,
} from "lucide-react";

// Define the structure of an HR document category.
interface HrDocumentCategory {
    id: number;
    name: string;
}

// Define the HR document record structure.
interface HrDocument {
    id: number;
    document_name: string;
    category: {
        id: number;
        name: string;
    } | null;
    description: string | null;
    original_name: string;
    mime_type: string;
    file_size: number;
    is_visible_to_employees: boolean;
    created_at: string;
    uploader?: {
        id: number;
        name: string;
    } | null;
}

// Define the pagination link structure.
interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

// Define the paginated document response.
interface DocumentPaginator {
    data: HrDocument[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

// Define the page properties.
interface Props {
    documents: DocumentPaginator;
    filters: {
        search?: string;
        category?: string;
    };
    flash: {
        success?: string | null;
    };
    categories: HrDocumentCategory[];
    auth: {
        user: {
            role: string;
        };
    };
}

export default function HrDocumentIndex({
    documents,
    categories,
    filters,
    flash,
    auth,
}: Props) {
    // Initialize document search state.
    const [search, setSearch] = useState(filters.search ?? "");
    const isFirstRender = useRef(true);

    // Control the visibility of the document upload modal.
    const [showUploadModal, setShowUploadModal] = useState(false);

    // Identify users who are allowed to manage HR documents.
    const isHrUser = ["superadmin", "hr_admin", "hr_staff"].includes(
        auth.user.role
    );

    // Store document details and the selected file.
    const uploadForm = useForm<{
        document_name: string;
        category_id: string;
        description: string;
        file: File | null;
        is_visible_to_employees: boolean;
    }>({
        document_name: "",
        category_id: "",
        description: "",
        file: null,
        is_visible_to_employees: false,
    });

    // Apply server-side document search with a 300ms debounce.
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                "/hr-documents",
                {
                    search,
                    category: filters.category ?? "",
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search]);

    // Control the category management modal.
    const [showCategoryModal, setShowCategoryModal] = useState(false);

    // Store the category name being added or edited.
    const [categoryName, setCategoryName] = useState("");

    // Store the category currently being edited.
    const [editingCategory, setEditingCategory] =
        useState<HrDocumentCategory | null>(null);

    // Save a new category or update the selected category.
    const saveCategory = () => {
        if (!categoryName.trim()) return;

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setCategoryName("");
                setEditingCategory(null);
            },
        };

        if (editingCategory) {
            router.put(
                `/hr-document-categories/${editingCategory.id}`,
                { name: categoryName.trim() },
                options
            );
        } else {
            router.post(
                "/hr-document-categories",
                { name: categoryName.trim() },
                options
            );
        }
    };

    // Load a category into the form for renaming.
    const editCategory = (category: HrDocumentCategory) => {
        setEditingCategory(category);
        setCategoryName(category.name);
    };

    // Delete a category after confirmation.
    const deleteCategory = (category: HrDocumentCategory) => {
        if (!window.confirm(`Delete the category "${category.name}"?`)) return;

        router.delete(`/hr-document-categories/${category.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Document Management" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Display successful operation messages. */}
                {flash?.success && (
                    <div
                        role="alert"
                        className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300"
                    >
                        <span>✓</span>
                        {flash.success}
                    </div>
                )}

                {/* Display the document management page heading. */}
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            HR Documents
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View and manage hospital HR forms and documents.
                        </p>
                    </div>

                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        Document Management
                    </span>
                </div>

                {/* Display the HR document listing card and toolbar. */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    {/* Display document search and management controls. */}
                    <div className="flex items-center gap-2 border-b border-gray-200 p-4 dark:border-gray-700">
                        <div className="relative min-w-0 flex-1">
                            <Search
                                size={18}
                                className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search HR documents..."
                                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-3 pl-10 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                            />
                        </div>

                        {/* Reserve the category management control. */}
                        <button
                            type="button"
                            onClick={() => setShowCategoryModal(true)}
                            title="Manage Categories"
                            aria-label="Manage Categories"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition hover:border-[#367c3c] hover:bg-green-50 hover:text-[#367c3c] dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                        >
                            <FolderCog size={18} />
                        </button>

                        {/* Open the HR document upload modal. */}
                        <button
                            type="button"
                            onClick={() => setShowUploadModal(true)}
                            title="Upload Document"
                            aria-label="Upload Document"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#367c3c] text-white transition hover:bg-[#28632e]"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    {/* Display individual HR document rows. */}
                    <div className="divide-y divide-gray-200 px-4 dark:divide-gray-700">
                        {documents.data.length > 0 ? (
                            documents.data.map((document) => (
                                <div
                                    key={document.id}
                                    className="flex flex-col gap-4 py-5"
                                >
                                    {/* Display document details and visibility status. */}
                                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                                                {document.document_name}
                                            </h3>

                                            <p className="mt-2 truncate text-sm text-gray-600 dark:text-gray-400">
                                                {document.original_name}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                                                {document.category?.name ??
                                                    "Uncategorized"}
                                                {" · "}
                                                Uploaded by{" "}
                                                {document.uploader?.name ??
                                                    "Unknown"}
                                            </p>
                                        </div>

                                        <span
                                            className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                                                document.is_visible_to_employees
                                                    ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                                                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                            }`}
                                        >
                                            {document.is_visible_to_employees
                                                ? "Visible"
                                                : "Hidden"}
                                        </span>
                                    </div>

                                    {/* Display document actions based on the authenticated user's role. */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        {/* Open the document in a new browser tab. */}
                                        <a
                                            href={`/hr-documents/${document.id}/view`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-green-100 hover:text-[#367c3c] dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-[#263329]"
                                        >
                                            <Eye size={15} />
                                            View
                                        </a>

                                        {/* Download the original document. */}
                                        <a
                                            href={`/hr-documents/${document.id}/download`}
                                            className="flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-green-100 hover:text-[#367c3c] dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-[#263329]"
                                        >
                                            <Download size={15} />
                                            Download
                                        </a>

                                        {isHrUser && (
                                            <>
                                                {/* Toggle employee access to this document. */}
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        router.patch(
                                                            `/hr-documents/${document.id}/visibility`,
                                                            {
                                                                is_visible_to_employees:
                                                                    !document.is_visible_to_employees,
                                                            },
                                                            {
                                                                preserveScroll:
                                                                    true,
                                                            }
                                                        );
                                                    }}
                                                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                                                        document.is_visible_to_employees
                                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200"
                                                            : "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-300"
                                                    }`}
                                                >
                                                    {document.is_visible_to_employees
                                                        ? "Hide from Employees"
                                                        : "Make Visible"}
                                                </button>

                                                {/* Delete the selected HR document. */}
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (
                                                            window.confirm(
                                                                `Are you sure you want to delete "${document.document_name}"?`
                                                            )
                                                        ) {
                                                            router.delete(
                                                                `/hr-documents/${document.id}`,
                                                                {
                                                                    preserveScroll:
                                                                        true,
                                                                }
                                                            );
                                                        }
                                                    }}
                                                    className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
                                                >
                                                    <Trash2 size={15} />
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            // Display an empty state when no documents are found.
                            <div className="py-12 text-center">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                                    {search
                                        ? "No matching documents found."
                                        : "No HR documents uploaded yet."}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Display document pagination controls. */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {documents.current_page} of{" "}
                            {documents.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {documents.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? "#"}
                                    preserveScroll
                                    className={`rounded-md px-3 py-2 text-sm ${
                                        link.active
                                            ? "bg-[#367c3c] text-white"
                                            : link.url
                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#263329] dark:text-gray-200 dark:hover:bg-[#344638]"
                                            : "cursor-not-allowed bg-gray-50 text-gray-400 dark:bg-[#202720] dark:text-gray-500"
                                    }`}
                                >
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Manage HR document categories modal. */}
            {showCategoryModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        {/* Category modal header. */}
                        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Manage Categories
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Add, rename, or remove document categories.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowCategoryModal(false);
                                    setCategoryName("");
                                    setEditingCategory(null);
                                }}
                                className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Add or rename a category. */}
                        <div className="space-y-3 border-b border-gray-200 p-5 dark:border-gray-700">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                {editingCategory
                                    ? "Rename Category"
                                    : "New Category"}
                            </label>

                            <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                    type="text"
                                    value={categoryName}
                                    onChange={(event) =>
                                        setCategoryName(event.target.value)
                                    }
                                    placeholder="Enter category name..."
                                    className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                />

                                <button
                                    type="button"
                                    onClick={saveCategory}
                                    disabled={!categoryName.trim()}
                                    className="flex items-center justify-center gap-2 rounded-lg bg-[#367c3c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#28632e] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Plus size={16} />
                                    {editingCategory ? "Update" : "Add"}
                                </button>
                            </div>

                            {editingCategory && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingCategory(null);
                                        setCategoryName("");
                                    }}
                                    className="text-xs font-medium text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                                >
                                    Cancel editing
                                </button>
                            )}
                        </div>

                        {/* Display existing categories and their actions. */}
                        <div className="max-h-[50vh] space-y-2 overflow-y-auto p-5">
                            <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Existing Categories ({categories.length})
                            </h3>

                            {categories.length > 0 ? (
                                categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-3 dark:border-gray-700"
                                    >
                                        <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                            {category.name}
                                        </span>

                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    editCategory(category)
                                                }
                                                title="Rename category"
                                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#367c3c] dark:hover:bg-[#263329]"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteCategory(category)
                                                }
                                                title="Delete category"
                                                className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                    No categories created yet.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Display the HR document upload modal. */}
            {showUploadModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        {/* Upload modal header. */}
                        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Upload HR Document
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Upload and organize HR forms and documents.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowUploadModal(false);
                                    uploadForm.reset();
                                    uploadForm.clearErrors();
                                }}
                                className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Submit the HR document upload form. */}
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();

                                uploadForm.post("/hr-documents", {
                                    forceFormData: true,
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        setShowUploadModal(false);
                                        uploadForm.reset();
                                    },
                                });
                            }}
                        >
                            <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                                {/* Document name field. */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Document Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={uploadForm.data.document_name}
                                        onChange={(event) =>
                                            uploadForm.setData(
                                                "document_name",
                                                event.target.value
                                            )
                                        }
                                        placeholder="e.g. Employee Handbook"
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                    />
                                    {uploadForm.errors.document_name && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {uploadForm.errors.document_name}
                                        </p>
                                    )}
                                </div>

                                {/* Document category field. */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Category *
                                    </label>
                                    <select
                                        value={uploadForm.data.category_id}
                                        onChange={(event) =>
                                            uploadForm.setData(
                                                "category_id",
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                    >
                                        <option value="">
                                            Select a category
                                        </option>
                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                    {uploadForm.errors.category_id && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {uploadForm.errors.category_id}
                                        </p>
                                    )}
                                </div>

                                {/* Document description field. */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Description
                                    </label>
                                    <textarea
                                        value={uploadForm.data.description}
                                        onChange={(event) =>
                                            uploadForm.setData(
                                                "description",
                                                event.target.value
                                            )
                                        }
                                        rows={3}
                                        placeholder="Enter a short description..."
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                    />
                                    {uploadForm.errors.description && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {uploadForm.errors.description}
                                        </p>
                                    )}
                                </div>

                                {/* Select the document file. */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Choose File *
                                    </label>
                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
                                        onChange={(event) =>
                                            uploadForm.setData(
                                                "file",
                                                event.target.files?.[0] ?? null
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-[#367c3c] dark:border-gray-600 dark:bg-[#202720] dark:text-gray-300 dark:file:bg-[#263329] dark:file:text-green-400"
                                    />
                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        PDF, Word, Excel, PowerPoint, JPG, or
                                        PNG. Maximum 10 MB.
                                    </p>
                                    {uploadForm.errors.file && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {uploadForm.errors.file}
                                        </p>
                                    )}
                                </div>

                                {/* Configure employee document visibility. */}
                                <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                    <label className="flex cursor-pointer items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={
                                                uploadForm.data
                                                    .is_visible_to_employees
                                            }
                                            onChange={(event) =>
                                                uploadForm.setData(
                                                    "is_visible_to_employees",
                                                    event.target.checked
                                                )
                                            }
                                            className="mt-1 h-4 w-4 accent-[#367c3c]"
                                        />
                                        <span>
                                            <span className="block text-sm font-medium text-gray-800 dark:text-gray-100">
                                                Visible to Employees
                                            </span>
                                            <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                                                Allow employees to view and
                                                download this document.
                                            </span>
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Upload modal footer actions. */}
                            <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-200 p-5 sm:flex-row dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowUploadModal(false);
                                        uploadForm.reset();
                                        uploadForm.clearErrors();
                                    }}
                                    className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={uploadForm.processing}
                                    className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#28632e] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {uploadForm.processing
                                        ? "Uploading..."
                                        : "Upload Document"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
